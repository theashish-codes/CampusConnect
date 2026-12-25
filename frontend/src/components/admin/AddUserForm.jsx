import { useState } from "react";
import { registerUser } from "../../api/auth.api";

const empty = {
  name: "", email: "", password: "", role: "student",
  department: "Computer Science", course: "B.Tech",
  year: "1", joiningYear: new Date().getFullYear(),
};

const departments = ["Computer Science", "Information Technology", "Electronics", "Electrical", "Mechanical", "Civil"];
const courses = ["B.Tech", "M.Tech", "BCA", "MCA", "BSc", "MSc"];
const box = "w-full px-4 py-2 rounded-lg bg-slate-700 text-white";

export default function AddUserForm() {
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setSaving(true);

    const { course, year, joiningYear, ...common } = form;
    const data = form.role === "student"
      ? { ...common, course, year, joiningYear: Number(joiningYear) }
      : common;

    try {
      const res = await registerUser(data);
      const id = res.data?.campusId;
      setMessage(`${form.name} added${id ? ` with Campus ID ${id}` : ""}`);
      setForm(empty);
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not add user");
    } finally {
      setSaving(false);
    }
  };

  const input = (name, placeholder, type = "text") => (
    <input name={name} type={type} placeholder={placeholder} value={form[name]}
      onChange={change} className={box} required />
  );

  const select = (name, options) => (
    <select name={name} value={form[name]} onChange={change} className={box}>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );

  return (
    <form onSubmit={handleSubmit} className="max-w-md bg-slate-800 p-6 rounded-2xl space-y-4">
      <h2 className="text-xl font-bold">Add User</h2>
      {message && <p className="text-yellow-300">{message}</p>}

      {input("name", "Full name")}
      {input("email", "Email", "email")}
      {input("password", "Password", "password")}
      {select("role", ["student", "faculty", "hod"])}
      {select("department", departments)}

      {form.role === "student" && (
        <>
          {select("course", courses)}
          <label className="block text-sm">Current year of study</label>
          {select("year", ["1", "2", "3", "4"])}
          <label className="block text-sm">Joining year</label>
          {input("joiningYear", "Joining year", "number")}
        </>
      )}

      <button disabled={saving} className="w-full py-2 bg-blue-600 rounded-lg font-semibold disabled:opacity-60">
        {saving ? "Adding..." : "Add User"}
      </button>
    </form>
  );
}