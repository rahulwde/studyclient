import React, { useEffect, useState,  use } from "react";
import Swal from "sweetalert2";
 import { AuthContext } from "../../../components/Context/AuthContext";
import { toast } from "react-hot-toast";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const UserManage = () => {
  const [usersData, setUsersData] = useState([]);
  const axiosSecure = useAxiosSecure();
  const { user: loggedInUser } = use(AuthContext);

  // Load all users on mount
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axiosSecure.get("/users");
        setUsersData(res.data);
      } catch (error) {
        console.error("Failed to fetch users:", error);
        toast.error("Failed to load users");
      }
    };
    fetchUsers();
  }, [axiosSecure]);

  // Handle role change and update in DB

const handleRoleChange = async (email, newRole) => {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: `Do you want to change the role to "${newRole}"?`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, change it!",
  });

  if (result.isConfirmed) {
    try {
      const res = await axiosSecure.patch(`/updateRole/${email}`, { role: newRole });
      if (res.data.modifiedCount > 0) {
        Swal.fire("Updated!", `Role changed to ${newRole}.`, "success");
        // Refresh users list
        const refreshed = await axiosSecure.get("/users");
        setUsersData(refreshed.data);
      }
    } catch (err) {
      console.error("Role update failed", err);
      Swal.fire("Error!", "Failed to update role.", "error");
    }
  } else {
    // If cancelled, you can optionally reset the select dropdown to old value here
  }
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
                    disabled={user.email === loggedInUser.email} // disable self-change optionally
                  >
                    <option value="student">Student</option>
                    <option value="tutor">Tutor</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td className="px-4 py-3 space-x-2">
                  {/* Edit/Delete buttons can be implemented later */}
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
