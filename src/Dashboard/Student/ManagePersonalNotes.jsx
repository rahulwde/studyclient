import {  use, useEffect, useState } from "react";
 
import Swal from "sweetalert2";
import { AuthContext } from "../../components/Context/AuthContext";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const ManagePersonalNotes = () => {
  const { user } = use(AuthContext);
  const axiosSecure = useAxiosSecure();
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);

  const fetchNotes = async () => {
    const res = await axiosSecure.get(`/notes?email=${user.email}`);
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This note will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });

    if (confirm.isConfirmed) {
      await axiosSecure.delete(`/notes/${id}`);
      Swal.fire("Deleted!", "Your note has been deleted.", "success");
      fetchNotes();
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const updatedNote = {
      title: e.target.title.value,
      description: e.target.description.value,
    };

    const res = await axiosSecure.patch(`/notes/${editingNote._id}`, updatedNote);
    if (res.data.modifiedCount > 0) {
      Swal.fire("Updated!", "Note updated successfully.", "success");
      setEditingNote(null);
      fetchNotes();
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h2 className="text-2xl font-bold mb-6 text-indigo-700 text-center">Manage Your Notes</h2>

      {notes.length === 0 ? (
        <p className="text-center text-gray-500">No notes available.</p>
      ) : (
        notes.map((note) => (
          <div key={note._id} className="bg-white p-4 mb-4 rounded shadow-md border">
            {editingNote?._id === note._id ? (
              <form onSubmit={handleUpdate} className="space-y-2">
                <input
                  name="title"
                  defaultValue={note.title}
                  className="w-full border px-3 py-2 rounded"
                  required
                />
                <textarea
                  name="description"
                  defaultValue={note.description}
                  className="w-full border px-3 py-2 rounded"
                  rows={4}
                  required
                />
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingNote(null)}
                    className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <h3 className="text-xl font-semibold">{note.title}</h3>
                <p className="text-gray-700">{note.description}</p>
                <div className="mt-2 flex gap-3">
                  <button
                    onClick={() => setEditingNote(note)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => handleDelete(note._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default ManagePersonalNotes;
