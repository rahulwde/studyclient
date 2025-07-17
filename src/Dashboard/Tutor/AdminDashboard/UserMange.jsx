import React, { useEffect, useState, useContext } from "react";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { AuthContext } from "../../../components/Context/AuthContext";

const UserManage = () => {
  const [usersData, setUsersData] = useState([]);
  const axiosSecure = useAxiosSecure();
  const { user } = useContext(AuthContext);

  // Load all users once
  useEffect(() => {
    axiosSecure.get("/users").then((res) => setUsersData(res.data));
  }, [axiosSecure]);

  // Handle role change and update in DB
  const handleRoleChange = (email, newRole) => {
    axiosSecure
      .patch(`/updateRole/${email}`, { User: newRole })
      .then((res) => {
        if (res.data.modifiedCount > 0) {
          alert(`Role updated to ${newRole}`);
          // Optionally refetch updated users:
          axiosSecure.get("/users").then((res) => setUsersData(res.data));
        }
      })
      .catch((err) => {
        console.error("Role update failed", err);
      });
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold mb-4">User Management</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-sm font-medium text-gray-700">#</th>
              <th className="px-4 py-3 text-sm font-medium text-gray-700">Name</th>
              <th className="px-4 py-3 text-sm font-medium text-gray-700">Email</th>
              <th className="px-4 py-3 text-sm font-medium text-gray-700">Role</th>
              <th className="px-4 py-3 text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {usersData.map((user, index) => (
              <tr key={user._id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm">{index + 1}</td>
                <td className="px-4 py-3 text-sm">{user.name || "N/A"}</td>
                <td className="px-4 py-3 text-sm">{user.email}</td>
                <td className="px-4 py-3 text-sm">
                  <select
                    onChange={(e) => handleRoleChange(user.email, e.target.value)}
                    defaultValue={user.role}
                    className="border border-gray-300 rounded px-2 py-1 text-sm"
                  >
                    <option value="student">Student</option>
                    <option value="tutor">Tutor</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td className="px-4 py-3 space-x-2">
                  <button className="px-3 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600">
                    Edit
                  </button>
                  <button className="px-3 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManage;
