import React, { useEffect, useState, useContext } from "react";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { AuthContext } from "../../components/Context/AuthContext";
import Swal from "sweetalert2";

const TutorMaterials = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();

  const [materials, setMaterials] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [selectedSession, setSelectedSession] = useState("");
  const [editMaterial, setEditMaterial] = useState(null);

  useEffect(() => {
    if (user?.email) {
      axiosSecure
        .get(`/tutor/approved-sessions?email=${user.email}`)
        .then((res) => setSessions(res.data));
    }
  }, [user, axiosSecure]);

  const fetchMaterials = () => {
    const query = selectedSession
      ? `/materials?email=${user?.email}&sessionId=${selectedSession}`
      : `/materials?email=${user?.email}`;

    axiosSecure.get(query).then((res) => setMaterials(res.data));
  };

  useEffect(() => {
    if (user?.email) {
      fetchMaterials();
    }
  }, [user, selectedSession]);

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to delete this material?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });

    if (confirm.isConfirmed) {
      const res = await axiosSecure.delete(`/materials/${id}`);
      if (res.data?.message) {
        Swal.fire("Deleted!", "Material deleted.", "success");
        fetchMaterials();
      }
    }
  };

  const handleEditClick = (material) => {
    setEditMaterial({ ...material });
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosSecure.patch(`/materials/${editMaterial._id}`, {
        title: editMaterial.title,
        link: editMaterial.link,
        image: editMaterial.image,
      });
      if (res.data?.message) {
        Swal.fire("Updated!", "Material updated successfully.", "success");
        fetchMaterials();
        setEditMaterial(null);
      }
    } catch (error) {
      Swal.fire("Error", "Failed to update material.", "error");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6 text-center text-[#343455]">
        My Uploaded Materials
      </h2>

      {sessions.length > 0 && (
        <div className="mb-6">
          <label className="block mb-1 font-medium text-[#343455]">
            Filter by Session:
          </label>
          <select
            className="border border-gray-300 rounded p-2 w-full md:w-1/2"
            value={selectedSession}
            onChange={(e) => setSelectedSession(e.target.value)}
          >
            <option value="">All Sessions</option>
            {sessions.map((session) => (
              <option key={session._id} value={session._id}>
                {session.title}
              </option>
            ))}
          </select>
        </div>
      )}

      {materials.length === 0 ? (
        <p className="text-center text-gray-600">No materials found.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {materials.map((material) => (
            <div
              key={material._id}
              className="border shadow-md rounded-lg p-4 bg-white relative"
            >
              <img
                src={material.image}
                alt={material.title}
                className="w-full h-40 object-cover rounded mb-3"
              />
              <h3 className="text-lg font-semibold text-[#343455]">
                {material.title}
              </h3>
              <p className="text-sm text-gray-600 mb-2">
                Session ID: {material.sessionId}
              </p>
              <a
                href={material.link}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 hover:underline text-sm"
              >
                View Material
              </a>

              <div className="absolute top-2 right-2 flex gap-2">
                <button
                  onClick={() => handleEditClick(material)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 text-xs rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(material._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 text-xs rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Update Modal */}
      {editMaterial && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <form
            onSubmit={handleUpdateSubmit}
            className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md"
          >
            <h3 className="text-xl font-semibold mb-4 text-[#343455]">
              Update Material
            </h3>

            <label className="block mb-2 font-medium text-sm">Title:</label>
            <input
              type="text"
              value={editMaterial.title}
              onChange={(e) =>
                setEditMaterial({ ...editMaterial, title: e.target.value })
              }
              className="border p-2 w-full rounded mb-4"
              required
            />

            <label className="block mb-2 font-medium text-sm">Image URL:</label>
            <input
              type="text"
              value={editMaterial.image}
              onChange={(e) =>
                setEditMaterial({ ...editMaterial, image: e.target.value })
              }
              className="border p-2 w-full rounded mb-4"
              required
            />

            <label className="block mb-2 font-medium text-sm">
              Google Drive Link:
            </label>
            <input
              type="text"
              value={editMaterial.link}
              onChange={(e) =>
                setEditMaterial({ ...editMaterial, link: e.target.value })
              }
              className="border p-2 w-full rounded mb-4"
              required
            />

            <div className="flex justify-between">
              <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
              >
                Update
              </button>
              <button
                type="button"
                onClick={() => setEditMaterial(null)}
                className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default TutorMaterials;
