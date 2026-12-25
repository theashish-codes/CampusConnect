import { useState, useEffect } from "react";
import { getPendingLeaves, reviewLeave } from "../../api/leave.api";

const day = (d) => new Date(d).toLocaleDateString("en-IN");

export default function LeaveApprovals() {
  const [leaves, setLeaves] = useState([]);
  const [message, setMessage] = useState("");

  const load = () =>
    getPendingLeaves()
      .then((res) => setLeaves(res.data.data))
      .catch((err) => setMessage(err.response?.data?.message || "Could not load requests"));

  useEffect(() => {
    load();
  }, []);

  const decide = async (id, status) => {
    try {
      await reviewLeave(id, status);
      setMessage(`Request ${status}`);
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not update request");
    }
  };

  return (
    <div className="bg-slate-800 p-6 rounded-2xl">
      <h2 className="text-xl font-bold mb-3">📝 Pending Leave Requests</h2>
      {message && <p className="text-yellow-300 mb-3">{message}</p>}
      {leaves.length === 0 && <p className="text-gray-400">No pending requests</p>}

      {leaves.map((leave) => (
        <div key={leave._id} className="border-t border-slate-700 py-3">
          <p className="font-semibold">
            {leave.student?.name} ({leave.student?.campusId})
          </p>
          <p className="text-sm text-gray-300">
            {leave.type}: {day(leave.fromDate)} to {day(leave.toDate)}
          </p>
          <p className="text-sm mb-2">{leave.reason}</p>
          <button onClick={() => decide(leave._id, "approved")} className="bg-green-600 px-4 py-1 rounded mr-2">
            Approve
          </button>
          <button onClick={() => decide(leave._id, "rejected")} className="bg-red-600 px-4 py-1 rounded">
            Reject
          </button>
        </div>
      ))}
    </div>
  );
}