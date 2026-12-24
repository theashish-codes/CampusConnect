export default function FeesCard() {
  return (
    <div className="bg-slate-800 p-4 rounded md:col-span-2">
      <h2 className="text-xl font-semibold mb-2">💰 Fees</h2>

      <p><b>Total Fees:</b> ₹60,000</p>
      <p><b>Paid:</b> ₹30,000</p>
      <p><b>Due:</b> ₹30,000</p>

      <button className="mt-3 bg-green-600 px-4 py-2 rounded hover:bg-green-700">
        Pay Fees
      </button>
    </div>
  );
}
