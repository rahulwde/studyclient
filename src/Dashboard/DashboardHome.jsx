import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../components/Context/AuthContext";
import useAxiosSecure from "../hooks/useAxiosSecure";
  
const DashboardHome = () => {
  const { user: loggedUser } = useContext(AuthContext);
  const [userInfo, setUserInfo] = useState(null);
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    if (loggedUser?.email) {
      axiosSecure
        .get(`/users/${loggedUser.email}`)
        .then((res) => setUserInfo(res.data))
        .catch((err) => console.error("Error loading user:", err));
    }
  }, [loggedUser?.email, axiosSecure]);

  if (!userInfo) {
    return (
      <div className="text-center py-20 text-lg text-gray-600">
        Loading your dashboard...
      </div>
    );
  }

  const { displayName, email, role, photoURL, uid } = userInfo;

  const aboutText = {
    admin: "You are an Admin. You can manage users, approve sessions, and control the entire platform.",
    tutor: "You are a Tutor. You can create sessions, upload study materials, and guide students.",
    student: "You are a Student. You can book sessions, join discussions, and access learning materials.",
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl shadow-xl p-6 text-center">
        <img
          src={photoURL || "/default-avatar.png"}
          alt="User Avatar"
          className="w-24 h-24 mx-auto rounded-full object-cover border-4 border-indigo-500"
        />
        <h2 className="text-2xl font-bold text-gray-800 mt-4">{displayName || "Unnamed User"}</h2>
        <p className="text-sm font-medium text-indigo-600 capitalize mt-1">Role: {role}</p>
        <p className="text-sm text-gray-700 mt-2">{aboutText[role] || "Welcome to your dashboard!"}</p>
        <div className="mt-6 text-sm text-gray-600 text-left space-y-1">
          <p><strong>Email:</strong> {email}</p>
          <p><strong>UID:</strong> {uid}</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
