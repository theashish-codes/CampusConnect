import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white p-4">
      <div className="max-w-md text-center bg-slate-800 p-8 rounded-2xl border border-slate-700">
        <h2 className="text-2xl font-bold mb-3">Registration</h2>
        <p className="text-gray-300 mb-6">
          Accounts are created by the campus admin. Please contact the admin office to get registered.
        </p>
        <button onClick={() => navigate("/")} className="px-4 py-2 bg-blue-600 rounded-lg">
          Go to Login
        </button>
      </div>
    </div>
  );
}