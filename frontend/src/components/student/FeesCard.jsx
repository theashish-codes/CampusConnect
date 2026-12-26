import { useState, useEffect } from "react";
import { getMyFees, payByUpi } from "../../api/fee.api";

const box = "w-full mb-2 p-2 bg-slate-900 rounded";

export default function FeesCard() {
  const [fees, setFees] = useState(null);
  const [amount, setAmount] = useState("");
  const [refNo, setRefNo] = useState("");
  const [message, setMessage] = useState("");

  const load = () =>
    getMyFees()
      .then((res) => setFees(res.data.data))
      .catch((err) => setMessage(err.response?.data?.message || "Could not load fees"));

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await payByUpi({ amount: Number(amount), refNo });
      setAmount("");
      setRefNo("");
      setMessage("Sent to admin for checking");
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not submit");
    }
  };

  return (
    <div className="bg-slate-800 p-4 rounded">
      <h2 className="text-xl font-semibold mb-2">💰 Fees</h2>
      {message && <p className="text-yellow-300 mb-2">{message}</p>}

      {fees && (
        <>
          <p className="mb-2">Total ₹{fees.total} | Paid ₹{fees.paid} | Due ₹{fees.due} | Checking ₹{fees.pending}</p>
          <form onSubmit={submit}>
            <input type="number" min="1" placeholder="Amount paid" value={amount} onChange={(e) => setAmount(e.target.value)} className={box} required />
            <input placeholder="12-digit UPI reference" pattern="\d{12}" value={refNo} onChange={(e) => setRefNo(e.target.value)} className={box} required />
            <button className="bg-blue-600 px-4 py-2 rounded">Submit payment</button>
          </form>
          {fees.payments.map((p) => (
            <p key={p._id} className="text-sm border-t border-slate-700 mt-2 pt-1">
              ₹{p.amount} by {p.mode} {p.refNo}: {p.status}
            </p>
          ))}
        </>
      )}
    </div>
  );
}