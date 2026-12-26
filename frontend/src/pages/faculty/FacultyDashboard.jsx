import { useNavigate } from "react-router-dom";
// import LeaveApprovals from "../../components/faculty/LeaveApprovals";
import MarkAttendance from "../../components/faculty/MarkAttendance";

export default function FacultyDashboard() {
  const navigate = useNavigate();

  const logout = () => {
    sessionStorage.clear();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">📘 Faculty Dashboard</h1>
          <button onClick={logout} className="px-4 py-2 bg-red-600 rounded-lg">Logout</button>
        </div>
        <MarkAttendance />
      </div>
    </div>
  );
}