import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

import ProfileCard from "../../components/student/ProfileCard";
import AttendanceCard from "../../components/student/AttendanceCard";
import LeaveForm from "../../components/student/LeaveForm";
import ComplaintBox from "../../components/student/ComplaintBox";
import FeesCard from "../../components/student/FeesCard";

export default function StudentDashboard() {
  const [noticeCount, setNoticeCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchNoticeCount = async () => {
      try {
        const { data } = await api.get("/notices");
        const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
        const recent = data.data.filter((n) => new Date(n.createdAt) > oneDayAgo);
        setNoticeCount(recent.length);
      } catch (error) {
        console.log("Could not fetch notices:", error);
      }
    };

    fetchNoticeCount();
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-6">🎓 Student Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ProfileCard />
        <AttendanceCard />

        <button
          onClick={() => navigate("/student/notices")}
          className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 px-5 py-2 rounded-full text-sm font-semibold cursor-pointer w-fit h-fit"
        >
          📢 Notices
          {noticeCount > 0 && (
            <span className="bg-red-500 text-xs font-bold px-2 py-0.5 rounded-full">
              {noticeCount}
            </span>
          )}
        </button>

        <LeaveForm />
        <ComplaintBox />
        <FeesCard />
      </div>
    </div>
  );
}