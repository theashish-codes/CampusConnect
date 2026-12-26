import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AddUserForm from "../../components/admin/AddUserForm";
import AddSubjectForm from "../../components/admin/AddSubjectForm";
import AddNoticeForm from "../../components/admin/AddNoticeForm";       
import ComplaintList from "../../components/ComplaintList";
import FeeDesk from "../../components/FeeDesk";

const sections = [
  { id: "users", icon: "👤", title: "Add User", text: "Students, faculty and HOD" },
  { id: "subjects", icon: "📚", title: "Subjects", text: "Create and assign faculty" },
  { id: "notices", icon: "📢", title: "Notices", text: "Post announcements" },
  { id: "complaints", icon: "📮", title: "Complaints", text: "View and resolve complaints" },
  { id: "fees", icon: "💰", title: "Fees", text: "Manage fee payments" },
];

export default function AdminDashboard() {
  const [active, setActive] = useState("users");
  const navigate = useNavigate();

  const logout = () => {
    sessionStorage.clear();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">🛠️ Admin Dashboard</h1>
          <button onClick={logout} className="px-4 py-2 bg-red-600 rounded-lg">
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`p-5 rounded-2xl text-left border cursor-pointer ${
                active === s.id
                  ? "bg-blue-600 border-blue-400"
                  : "bg-slate-800 border-slate-700 hover:border-blue-500"
              }`}
            >
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="font-bold">{s.title}</div>
              <div className="text-sm text-gray-300">{s.text}</div>
            </button>
          ))}
        </div>

        <div className="max-w-md mx-auto">
          {active === "users" && <AddUserForm />}
          {active === "subjects" && <AddSubjectForm />}
          {active === "notices" && <AddNoticeForm />}
          {active === "complaints" && <ComplaintList />}
          {active === "fees" && <FeeDesk />}
        </div>
      </div>
    </div>
  );
}