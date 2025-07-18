import React, { useState } from "react";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";

const AdminSessions = () => {
  const [modalSessionId, setModalSessionId] = useState(null);
  const [isPaid, setIsPaid] = useState("free");
  const [amount, setAmount] = useState(0);

 const {
  data: sessions = [],
  refetch,
   
} = useQuery({
  queryKey: ['admin-sessions'],
  queryFn: async () => {
    const res = await axios.get('http://localhost:5000/admin/sessions');
    return res.data;
  },
  // optional config:
  staleTime: 1000 * 60 * 5, // 5 minutes
  retry: 1,
});

  const handleApprove = async () => {
    await axios.patch(`http://localhost:5000/admin/sessions/approve/${modalSessionId}`, {
      isPaid,
      amount,
    });
    setModalSessionId(null);
    refetch();
  };

 const handleReject = async (id) => {
  await axios.delete(`http://localhost:5000/admin/sessions/reject/${id}`);
  refetch();
};


  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/admin/sessions/${id}`);
    refetch();
  };

  const handleUpdate = async (session) => {
    const updatedTitle = prompt("Enter new session title", session.session_title);
    if (!updatedTitle) return;

    await axios.patch(`http://localhost:5000/admin/sessions/update/${session._id}`, {
      session_title: updatedTitle,
    });
    refetch();
  };

  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-4">All Study Sessions</h2>

      {sessions.map((session) => (
        <div key={session._id} className="border p-4 rounded mb-3 shadow">
          <h3 className="text-lg font-semibold">{session.session_title}</h3>
          <p>Status: <span className={
              session.status === 'approved' ? 'text-green-600' :
              session.status === 'pending' ? 'text-yellow-500' :
              'text-red-600'}>{session.status}</span></p>
          <p>Fee: {session.session_fee ?? 0}</p>

          {session.status === "pending" && (
            <div className="mt-2 space-x-2">
              <button
                onClick={() => setModalSessionId(session._id)}
                className="bg-blue-500 text-white px-4 py-1 rounded"
              >
                Approve
              </button>
              <button
                onClick={() => handleReject(session._id)}
                className="bg-red-500 text-white px-4 py-1 rounded"
              >
                Reject
              </button>
            </div>
          )}

          {session.status === "approved" && (
            <div className="mt-2 space-x-2">
              <button
                onClick={() => handleUpdate(session)}
                className="bg-yellow-500 text-white px-4 py-1 rounded"
              >
                Update
              </button>
              <button
                onClick={() => handleDelete(session._id)}
                className="bg-red-600 text-white px-4 py-1 rounded"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      ))}

      {modalSessionId && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded shadow-md">
            <h3 className="text-xl font-bold mb-4">Approve Session</h3>
            <select
              className="border p-2 w-full mb-3"
              value={isPaid}
              onChange={(e) => setIsPaid(e.target.value)}
            >
              <option value="free">Free</option>
              <option value="paid">Paid</option>
            </select>

            {isPaid === "paid" && (
              <input
                type="number"
                placeholder="Enter amount"
                className="border p-2 w-full mb-3"
                onChange={(e) => setAmount(e.target.value)}
              />
            )}

            <div className="flex justify-end space-x-2">
              <button
                onClick={handleApprove}
                className="bg-green-600 text-white px-4 py-1 rounded"
              >
                Confirm
              </button>
              <button
                onClick={() => setModalSessionId(null)}
                className="bg-gray-500 text-white px-4 py-1 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSessions;
