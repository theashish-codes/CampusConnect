import { useState, useEffect } from "react";
import { getAllComplaints, resolveComplaint, setPriority } from "../api/complaint.api";

const handles = { hod: "departmental", admin: "administrative" };

export default function ComplaintList() {
  const [list, setList] = useState([]);
  const [message, setMessage] = useState("");
  const { role } = JSON.parse(sessionStorage.getItem("user"));

  const load = () =>
    getAllComplaints()
      .then((res) => setList(res.data.data))
      .catch(() => setMessage("Could not load complaints"));

  useEffect(() => {
    load();
  }, []);

  const run = async (action) => {
    try {
      await action();
      setMessage("Updated");
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not update");
    }
  };

  const resolve = (id) => {
    const reply = window.prompt("Reply to the student:");
    if (reply !== null) run(() => resolveComplaint(id, reply));
  };

  return (
    <div className="bg-slate-800 p-6 rounded-2xl mt-6">
      <h2 className="text-xl font-bold mb-3">📮 Complaints</h2>
      {message && <p className="text-yellow-300">{message}</p>}
      {list.length === 0 && <p className="text-gray-400">No complaints</p>}

      {list.map((c) => (
        <div key={c._id} className="border-t border-slate-700 py-3">
          <p className="font-semibold">{c.title} ({c.category})</p>
          <p className="text-sm text-gray-300">{c.student?.name}, {c.student?.campusId}: {c.status}</p>
          <p className="text-sm mb-2">{c.description}</p>

          <select value={c.priority} onChange={(e) => run(() => setPriority(c._id, e.target.value))} className="bg-slate-700 p-1 rounded mr-2">
            <option value="normal">Normal</option>
            <option value="important">Important</option>
            <option value="urgent">Urgent</option>
          </select>

          {c.status === "open" && c.category === handles[role] && (
            <button onClick={() => resolve(c._id)} className="bg-green-600 px-3 py-1 rounded">Resolve</button>
          )}
        </div>
      ))}
    </div>
  );
}