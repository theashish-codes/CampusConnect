export default function LeaveForm() {
  return (
    <div className="bg-slate-800 p-4 rounded">
      <h2 className="text-xl font-semibold mb-2">📝 Apply Leave</h2>

      <input
        type="date"
        className="w-full mb-2 p-2 bg-slate-900 rounded"
      />

      <textarea
        placeholder="Reason"
        className="w-full p-2 bg-slate-900 rounded mb-2"
      />

      <button className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700">
        Submit Leave
      </button>
    </div>
  );
}
