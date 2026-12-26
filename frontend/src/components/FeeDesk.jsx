import { useState, useEffect } from "react";
import { payByCash, setCourseFee, getPendingPayments, reviewPayment, getStudents } from "../api/fee.api";

const box = "w-full mb-2 p-2 bg-slate-700 rounded";
const courses = ["B.Tech", "M.Tech", "BCA", "MCA", "BSc", "MSc"];

export default function FeeDesk() {
  const isAdmin = JSON.parse(sessionStorage.getItem("user")).role === "admin";
  const [students, setStudents] = useState([]);
  const [pending, setPending] = useState([]);
  const [cash, setCash] = useState({ student: "", amount: "" });
  const [fee, setFee] = useState({ course: "B.Tech", total: "" });
  const [message, setMessage] = useState("");

  const loadPending = () => isAdmin && getPendingPayments().then((res) => setPending(res.data.data));

  useEffect(() => {
    getStudents().then((res) => setStudents(res.data.data));
    loadPending();
  }, []);

  const run = async (action, success) => {
    try {
      await action();
      setMessage(success);
      loadPending();
    } catch (err) {
      setMessage(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="bg-slate-800 p-6 rounded-2xl mt-6">
      <h2 className="text-xl font-bold mb-3">💰 Fees</h2>
      {message && <p className="text-yellow-300 mb-2">{message}</p>}

      {isAdmin && (
        <form onSubmit={(e) => { e.preventDefault(); run(() => setCourseFee(fee), "Course fee saved"); }} className="mb-5">
          <h3 className="font-semibold mb-1">Course fee</h3>
          <select value={fee.course} onChange={(e) => setFee({ ...fee, course: e.target.value })} className={box}>
            {courses.map((c) => <option key={c}>{c}</option>)}
          </select>
          <input type="number" min="1" placeholder="Total fee" value={fee.total} onChange={(e) => setFee({ ...fee, total: e.target.value })} className={box} required />
          <button className="bg-blue-600 px-4 py-2 rounded">Save fee</button>
        </form>
      )}

      <form onSubmit={(e) => { e.preventDefault(); run(() => payByCash(cash), "Cash recorded"); }}>
        <h3 className="font-semibold mb-1">Cash payment</h3>
        <select value={cash.student} onChange={(e) => setCash({ ...cash, student: e.target.value })} className={box} required>
          <option value="">Select student</option>
          {students.map((s) => <option key={s._id} value={s._id}>{s.campusId} - {s.name}</option>)}
        </select>
        <input type="number" min="1" placeholder="Amount" value={cash.amount} onChange={(e) => setCash({ ...cash, amount: e.target.value })} className={box} required />
        <button className="bg-blue-600 px-4 py-2 rounded">Record cash</button>
      </form>

      {isAdmin && (
        <>
          <h3 className="font-semibold mt-5">UPI requests</h3>
          {pending.length === 0 && <p className="text-gray-400">None pending</p>}
          {pending.map((p) => (
            <div key={p._id} className="border-t border-slate-700 py-2">
              <p>{p.student?.name} ({p.student?.campusId}): ₹{p.amount}, Ref {p.refNo}</p>
              <button onClick={() => run(() => reviewPayment(p._id, "accepted"), "Accepted")} className="bg-green-600 px-3 py-1 rounded mr-2">Accept</button>
              <button onClick={() => run(() => reviewPayment(p._id, "rejected"), "Rejected")} className="bg-red-600 px-3 py-1 rounded">Reject</button>
            </div>
          ))}
        </>
      )}
    </div>
  );
}