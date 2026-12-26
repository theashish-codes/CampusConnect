import {useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";

import ProfileCard from "../../components/student/ProfileCard";
import AttendanceCard from "../../components/student/AttendanceCard";
import LeaveForm from "../../components/student/LeaveForm";
import ComplaintBox from "../../components/student/ComplaintBox";
import FeesCard from "../../components/student/FeesCard";

export default function StudentDashboard() {
  const [student, setStudent] = useState(null);
  const [noticeCount, setNoticeCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate fetching student data
    const fetchStudentData = async () => {try {

        const token = sessionStorage.getItem("token");

        const response = await fetch(
          "http://localhost:5000/api/users/me",
          {
            method: "GET",

            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        setStudent(data);

      } catch (error) {

        console.log("Error:", error);
      }
    };

    const fetchNoticeCount = async () => {
      try {
        const token = sessionStorage.getItem("token");

        const response = await fetch("http://localhost:5000/api/notices", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await response.json();

        // Count notices from last 24 hours as "new"
        const recentNotices = data.data.filter(notice => {
          const noticeDate = new Date(notice.createdAt);
          const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
          return noticeDate > oneDayAgo;
        });

        setNoticeCount(recentNotices.length);
          } catch (error) {
        console.log("Could not fetch notices:", error);
        setNoticeCount(0);
      }
    };



    fetchStudentData();
    fetchNoticeCount();

  }, []);

  if (!student) {
    return (
      <div className="min-h-screen bg-slate-900 text-white p-6">
        Loading...
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <h1 className="relative flex items-center text-3xl font-bold mb-6 ">🎓 Student Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ProfileCard student={student}/>
        <AttendanceCard />

         {/* Notices Button - NEW */}
        <button
          onClick={() => navigate('/student/notices')}
          className="relative flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer w-fit"
        >
          {/* Notification Badge */}
          {noticeCount > 0 && (
            <div className="absolute top-4 right-4 inline-flex items-center justify-center min-w-8 h-8 px-2 text-sm font-bold text-white bg-red-500 rounded-full animate-pulse shadow-lg">
              {noticeCount > 9 ? '9+' : noticeCount}
            </div>
          )}

          <div className="flex items-center justify-between mb-3">
            {/* <span className="text-4xl">📢</span> */}
            <svg 
              className="w-6 h-6 text-white/60 group-hover:text-white group-hover:translate-x-1 transition-all" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
           <span>📢 Notices</span>

           {noticeCount > 0 && (
      <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
        {noticeCount}
      </span>
    )}
        
            <span className="text-xs text-white/80 mt-1">
    View all announcements
  </span>
          
        </button>
        <LeaveForm />
        <ComplaintBox />
        <FeesCard />
      </div>
    </div>
  );
}
