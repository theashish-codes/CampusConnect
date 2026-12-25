import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SplashScreen from "./components/SplashScreen";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NoticeBoard from "./pages/NoticeBoard";
import StudentDashboard from "./pages/student/StudentDashboard";
import FacultyDashboard from "./pages/faculty/FacultyDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import HodDashboard from "./pages/hod/HodDashboard";

function App() {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return <SplashScreen onFinish={() => setLoading(false)} />;
  }

  // Wraps a page so only a logged-in user with the right role can see it
  const guard = (page, role) => (
    <ProtectedRoute role={role}>{page}</ProtectedRoute>
  );

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/student/dashboard" element={guard(<StudentDashboard />, "student")} />
        <Route path="/faculty/dashboard" element={guard(<FacultyDashboard />, "faculty")} />
        <Route path="/admin/dashboard" element={guard(<AdminDashboard />, "admin")} />
        <Route path="/hod/dashboard" element={guard(<HodDashboard />, "hod")} />

        <Route path="/notices" element={guard(<NoticeBoard />)} />
        <Route path="/student/notices" element={guard(<NoticeBoard />, "student")} />
        <Route path="/faculty/notices" element={guard(<NoticeBoard />, "faculty")} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;