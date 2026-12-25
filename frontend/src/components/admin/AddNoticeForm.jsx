import { useState } from "react";
import { createNotice } from "../../api/notice.api";

const empty = { title: "", content: "", category: "general", audience: "all" };
const box = "w-full px-4 py-2 rounded-lg bg-slate-700 text-white";

export default function AddNoticeForm() {
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { audience, ...rest } = form;
    try {
      await createNotice({ ...rest, targetAudience: [audience] });
      setMessage("Notice posted");
      setForm(empty);
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not post notice");
    }
  };

  const select = (name, options) => (
    <select name={name} value={form[name]} onChange={change} className={box}>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800 p-6 rounded-2xl space-y-4">
      <h2 className="text-xl font-bold">Post Notice</h2>
      {message && <p className="text-yellow-300">{message}</p>}

      <input name="title" placeholder="Title" value={form.title} onChange={change} className={box} required />
      <textarea name="content" placeholder="Message" rows="4" value={form.content} onChange={change} className={box} required />

      <label className="block text-sm">Category</label>
      {select("category", ["general", "urgent", "exam", "event", "holiday", "academic"])}
      <label className="block text-sm">Who can see it</label>
      {select("audience", ["all", "student", "faculty", "hod"])}

      <button className="w-full py-2 bg-blue-600 rounded-lg font-semibold">Post Notice</button>
    </form>
  );
}