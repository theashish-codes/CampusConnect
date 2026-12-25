import { useState, useEffect } from "react";
import { applyLeave, getMyLeaves } from "../../api/leave.api";

const empty = { type: "medical", fromDate: "", toDate: "", reason: "" };
const box = "w-full mb-2 p-2 bg-slate-900 rounded";
const colors = { pending: "text-yellow-400", approved: "text-green-400", rejected: "text-red-400" };

export default function LeaveForm() {
  const [form, setForm] = useState(empty);
  const [leaves, setLeaves] = useState([]);
  const [message, setMessage] = useState("");

  const loadLeaves = () =>
    getMyLeaves()
      .then((res) => setLeaves(res.data.data))
      .catch(() => setMessage("Could not load your requests"));

  useEffect(() => {
    loadLeaves();
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await applyLeave(form);
      setMessage("Leave request sent");
      setForm(empty);
      loadLeaves();
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not send request");
    }
  };

  return (
    <div className="bg-slate-800 p-4 rounded">
      <h2 className="text-xl font-semibold mb-2">📝 Apply Leave</h2>
      {message && <p className="text-yellow-300 mb-2">{message}</p>}

      <form onSubmit={handleSubmit}>
        <select name="type" value={form.type} onChange={change} className={box}>
          <option value="medical">Medical leave</option>
          <option value="duty">Duty leave</option>
        </select>

        <label className="text-sm">From</label>
        <input type="date" name="fromDate" value={form.fromDate} onChange={change} className={box} required />

        <label className="text-sm">To</label>
        <input type="date" name="toDate" value={form.toDate} min={form.fromDate} onChange={change} className={box} required />

        <textarea name="reason" placeholder="Reason" value={form.reason} onChange={change} className={box} required />

        <button className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700">
          Submit Leave
        </button>
      </form>

      <h3 className="font-semibold mt-4 mb-1">My requests</h3>
      {leaves.length === 0 && <p className="text-sm text-gray-400">No requests yet</p>}
      {leaves.map((leave) => (
        <div key={leave._id} className="flex justify-between text-sm py-1 border-t border-slate-700">
          <span>
            {leave.type}: {new Date(leave.fromDate).toLocaleDateString("en-IN")} to{" "}
            {new Date(leave.toDate).toLocaleDateString("en-IN")}
          </span>
          <span className={colors[leave.status]}>{leave.status}</span>
        </div>
      ))}
    </div>
  );
}