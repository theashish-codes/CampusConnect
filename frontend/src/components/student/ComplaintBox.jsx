export default function ComplaintBox() {
  return (
    <div className="bg-slate-800 p-4 rounded">
      <h2 className="text-xl font-semibold mb-2">🚨 Raise Complaint</h2>

      <textarea
        placeholder="Write your complaint..."
        className="w-full p-2 bg-slate-900 rounded mb-2"
      />

      <button className="bg-red-600 px-4 py-2 rounded hover:bg-red-700">
        Submit Complaint
      </button>
    </div>
  );
}
