import React, { useEffect, useState, useContext } from "react";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../hooks/useAxiosSecure"; // ✅ custom secure axios hook
import { AuthContext } from "../../../components/Context/AuthContext";

const AdminAllMaterials = () => {
  const [materials, setMaterials] = useState([]);
  const axiosSecure = useAxiosSecure();
  const { user } = useContext(AuthContext);

  useEffect(() => {
    axiosSecure
      .get("/materials") // ✅ all materials for admin
      .then((res) => setMaterials(res.data))
      .catch((err) => console.error("Failed to fetch materials:", err));
  }, [axiosSecure]);

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (confirm.isConfirmed) {
      try {
        await axiosSecure.delete(`/materials/${id}`);
        Swal.fire("Deleted!", "Material has been removed.", "success");
        setMaterials((prev) => prev.filter((m) => m._id !== id));
      } catch (error) {
        console.error("Delete error:", error);
        Swal.fire("Error!", "Failed to delete material.", "error");
      }
    }
  };

  return (
    <div className="p-5 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-semibold mb-5 text-center">All Study Materials</h2>

      {materials.length === 0 ? (
        <p className="text-center">No materials uploaded yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materials.map((mat) => (
            <div key={mat._id} className="bg-white border border-gray-200 p-4 rounded shadow">
              <img
                src={mat.image}
                alt="Material"
                className="w-full h-40 object-cover rounded mb-3"
              />
              <h3 className="text-lg font-bold mb-1">{mat.title}</h3>
              <p className="text-sm text-gray-600 mb-1">
                <strong>Session ID:</strong> {mat.sessionId}
              </p>
              <p className="text-sm text-gray-600 mb-1">
                <strong>Tutor Email:</strong> {mat.tutorEmail}
              </p>
              <a
                href={mat.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline text-sm block mb-3"
              >
                View Resource
              </a>
              <button
                onClick={() => handleDelete(mat._id)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminAllMaterials;
