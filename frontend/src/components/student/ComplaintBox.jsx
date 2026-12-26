import { useState, useEffect } from "react";
import { raiseComplaint, getMyComplaints } from "../../api/complaint.api";

const empty = { category: "departmental", title: "", description: "" };
const box = "w-full mb-2 p-2 bg-slate-900 rounded";

export default function ComplaintBox() {
  const [form, setForm] = useState(empty);
  const [list, setList] = useState([]);
  const [message, setMessage] = useState("");

  const load = () =>
    getMyComplaints()
      .then((res) => setList(res.data.data))
      .catch(() => setMessage("Could not load complaints"));

  useEffect(() => {
    load();
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await raiseComplaint(form);
      setForm(empty);
      setMessage("Complaint sent");
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not send");
    }
  };

  return (
    <div className="bg-slate-800 p-4 rounded">
      <h2 className="text-xl font-semibold mb-2">📮 Complaint Box</h2>
      {message && <p className="text-yellow-300 mb-2">{message}</p>}

      <form onSubmit={submit}>
        <select name="category" value={form.category} onChange={change} className={box}>
          <option value="departmental">Departmental</option>
          <option value="administrative">Administrative</option>
        </select>
        <input name="title" placeholder="Title" value={form.title} onChange={change} className={box} required />
        <textarea name="description" placeholder="Describe the problem" value={form.description} onChange={change} className={box} required />
        <button className="bg-blue-600 px-4 py-2 rounded">Submit</button>
      </form>

      {list.map((c) => (
        <div key={c._id} className="border-t border-slate-700 mt-2 pt-2 text-sm">
          <p>{c.title} ({c.category}): {c.status}, {c.priority}</p>
          {c.reply && <p className="text-green-400">Reply: {c.reply}</p>}
        </div>
      ))}
    </div>
  );
}