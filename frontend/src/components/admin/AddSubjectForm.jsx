import { useState, useEffect } from "react";
import { getFacultyList, createSubject } from "../../api/subject.api";

const empty = { name: "", code: "", semester: "1", faculty: "" };
const box = "w-full px-4 py-2 rounded-lg bg-slate-700 text-white";

export default function AddSubjectForm() {
  const [form, setForm] = useState(empty);
  const [facultyList, setFacultyList] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getFacultyList()
      .then((res) => setFacultyList(res.data.data))
      .catch(() => setMessage("Could not load faculty"));
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createSubject(form);
      setMessage(`${form.name} created`);
      setForm(empty);
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not create subject");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800 p-6 rounded-2xl space-y-4">
      <h2 className="text-xl font-bold">Add Subject</h2>
      {message && <p className="text-yellow-300">{message}</p>}

      <input name="name" placeholder="Subject name" value={form.name} onChange={change} className={box} required />
      <input name="code" placeholder="Code, e.g. CS302" value={form.code} onChange={change} className={box} required />
      <input name="semester" type="number" min="1" max="8" value={form.semester} onChange={change} className={box} required />

      <select name="faculty" value={form.faculty} onChange={change} className={box} required>
        <option value="">Select faculty</option>
        {facultyList.map((f) => (
          <option key={f._id} value={f._id}>{f.name} ({f.email})</option>
        ))}
      </select>

      <button className="w-full py-2 bg-blue-600 rounded-lg font-semibold">Create Subject</button>
    </form>
  );
}