import React, { useEffect, useState, useContext } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../../../components/Context/AuthContext";
import { toast } from "react-hot-toast";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const UserManage = () => {
  const [usersData, setUsersData] = useState([]);
  const axiosSecure = useAxiosSecure();
  const { user: loggedInUser } = useContext(AuthContext);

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

  // Handle Role Change
  const handleRoleChange = async (email, newRole) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: `Change role to "${newRole}"?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, change it!",
    });

    if (result.isConfirmed) {
      try {
        const res = await axiosSecure.patch(`/updateRole/${email}`, { role: newRole });
        if (res.data.modifiedCount > 0) {
          Swal.fire("Updated!", `Role changed to ${newRole}.`, "success");
          const refreshed = await axiosSecure.get("/users");
          setUsersData(refreshed.data);
        }
      } catch (err) {
        console.error("Role update failed", err);
        Swal.fire("Error!", "Failed to update role.", "error");
      }
    }
  };

  // Handle Delete
  const handleDeleteUser = async (userId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to delete this user?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        const res = await axiosSecure.delete(`/users/${userId}`);
        if (res.data.deletedCount > 0) {
          toast.success("User deleted successfully");
          setUsersData(usersData.filter((u) => u._id !== userId));
        }
      } catch (err) {
        console.error("Delete failed", err);
        toast.error("Failed to delete user");
      }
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
              <th className="px-4 py-3 text-sm font-medium text-gray-700">Action</th>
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
                    disabled={user.email === loggedInUser?.email}
                  >
                    <option value="student">Student</option>
                    <option value="tutor">Tutor</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => handleDeleteUser(user._id)}
                    className="px-3 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600"
                    disabled={user.email === loggedInUser?.email}
                  >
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
