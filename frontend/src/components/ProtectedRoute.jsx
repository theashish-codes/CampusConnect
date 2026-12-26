import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ role, children }) {
  const token = sessionStorage.getItem("token");
  const user = JSON.parse(sessionStorage.getItem("user") || "null");

  if (!token || !user || (role && user.role !== role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}