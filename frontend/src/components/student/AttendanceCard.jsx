import { useState, useEffect } from "react";
import { getMyAttendance } from "../../api/attendance.api";

export default function AttendanceCard() {
  const [subjects, setSubjects] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyAttendance()
      .then((res) => setSubjects(res.data.data.subjects))
      .catch((err) =>
        setError(err.response?.data?.message || "Failed to load attendance")
      );
  }, []);

  if (error) return <p className="text-red-400">{error}</p>;
  if (!subjects) return <p>Loading attendance...</p>;
  if (subjects.length === 0) return <p className="text-gray-300">No attendance marked yet</p>;

  return (
    <div className="space-y-4">
      {subjects.map(({ subject, percentage, present, totalClasses }) => (
        <div key={subject.id} className="flex items-center justify-between bg-white/10 p-3 rounded-lg">
          <div>
            <h3 className="font-semibold text-white">{subject.name}</h3>
            <p className="text-sm text-gray-300">
              {present} of {totalClasses} classes attended
            </p>
          </div>

          <div
            className="w-14 h-14 rounded-full flex items-center justify-center text-sm font-bold"
            style={{
              background: `conic-gradient(${percentage >= 75 ? "#22c55e" : "#ef4444"} ${percentage}%, #1e293b 0%)`,
            }}
          >
            <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center text-white text-xs">
              {percentage}%
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}