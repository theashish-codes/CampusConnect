import { useState } from "react";
import SplashScreen from "./components/SplashScreen";
import Login from "./pages/Login";
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Register from "./pages/Register";
import NoticeBoard from './pages/NoticeBoard';


import StudentDashboard from "./pages/student/StudentDashboard";
import FacultyDashboard from "./pages/faculty/FacultyDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";  


function App() {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return <SplashScreen onFinish={() => setLoading(false)} />;
  }

   return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/faculty/dashboard" element={<FacultyDashboard />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/register" element={<Register />} />
        <Route path="/notices" element={<NoticeBoard />} />
<Route path="/student/notices" element={<NoticeBoard />} />
<Route path="/faculty/notices" element={<NoticeBoard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
