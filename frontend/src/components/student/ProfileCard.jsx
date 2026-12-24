import { useState, useEffect } from "react";
import { getMyProfile } from "../../api/auth.api";

export default function ProfileCard() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyProfile()
      .then((res) => setUser(res.data.data))
      .catch((err) =>
        setError(err.response?.data?.message || "Failed to load profile")
      );
  }, []);

  if (error) return <div className="bg-slate-800 rounded-lg p-6 text-red-400">{error}</div>;
  if (!user) return <div className="bg-slate-800 rounded-lg p-6">Loading profile...</div>;

  const details = [
    ["Email", user.email],
    ["Department", user.department],
    ["Course", user.course],
    ["Year", user.year],
  ];

  return (
    <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg shadow-xl p-6 text-white">
      <div className="flex justify-center mb-4">
        <div className="h-20 w-20 bg-white rounded-full flex items-center justify-center text-blue-500 text-3xl font-bold">
          {user.name.charAt(0).toUpperCase()}
        </div>
      </div>

      <div className="text-center mb-4">
        <h2 className="text-2xl font-bold">{user.name}</h2>
        <p className="text-blue-100 uppercase text-sm tracking-wider">{user.role}</p>
      </div>

      {user.campusId && (
        <div className="mb-4 p-3 bg-white/20 border border-white/30 rounded-lg text-center">
          <p className="text-xs text-blue-100 mb-1">Campus ID</p>
          <p className="text-2xl font-bold tracking-widest font-mono">{user.campusId}</p>
        </div>
      )}

      <div className="space-y-3 bg-white/10 rounded-lg p-4">
        {details.map(([label, value]) =>
          value ? (
            <div key={label} className="flex justify-between gap-4 text-sm">
              <span className="text-blue-100">{label}:</span>
              <span className="font-medium break-all">{value}</span>
            </div>
          ) : null
        )}
      </div>
    </div>
  );
}