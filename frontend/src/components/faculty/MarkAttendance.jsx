import { useState, useEffect } from "react";
import { markAttendance, getStudents, getSubjects } from "../../api/attendance.api";

const box = "w-full p-2 mb-3 rounded-lg bg-slate-700";

export default function MarkAttendance() {
  const [subjects, setSubjects] = useState([]);
  const [students, setStudents] = useState([]);
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState(new Date().toLocaleDateString("en-CA"));
  const [absent, setAbsent] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    const me = JSON.parse(sessionStorage.getItem("user"));
    Promise.all([getSubjects(), getStudents()])
      .then(([sub, stu]) => {
        setSubjects(sub.data.filter((s) => s.faculty?._id === me._id));
        setStudents(stu.data.data);
      })
      .catch(() => setMessage("Could not load subjects or students"));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("Saving...");

    const results = await Promise.allSettled(
      students.map((s) =>
        markAttendance({
          studentId: s._id,
          subject,
          date,
          status: absent[s._id] ? "absent" : "present",
        })
      )
    );

    const failed = results.filter((r) => r.status === "rejected");
    setMessage(
      `Saved ${results.length - failed.length} of ${results.length}. ` +
        (failed[0]?.reason.response?.data?.message || "")
    );
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800 p-6 rounded-2xl">
      <h2 className="text-xl font-bold mb-3">✅ Mark Attendance</h2>
      {message && <p className="text-yellow-300 mb-3">{message}</p>}

      <select value={subject} onChange={(e) => setSubject(e.target.value)} className={box} required>
        <option value="">Select subject</option>
        {subjects.map((s) => (
          <option key={s._id} value={s._id}>{s.name} ({s.code})</option>
        ))}
      </select>

      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={box} required />

      <p className="text-sm text-gray-400 mb-2">Tick only the absent students</p>
      {students.map((s) => (
        <label key={s._id} className="flex justify-between py-2 border-t border-slate-700">
          <span>{s.campusId} - {s.name}</span>
          <input
            type="checkbox"
            checked={!!absent[s._id]}
            onChange={(e) => setAbsent({ ...absent, [s._id]: e.target.checked })}
          />
        </label>
      ))}

      <button className="mt-3 bg-blue-600 px-4 py-2 rounded-lg">Save Attendance</button>
    </form>
  );
}