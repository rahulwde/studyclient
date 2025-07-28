import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const AdminSessions = () => {
  const [modalSessionId, setModalSessionId] = useState(null);
  const [isPaid, setIsPaid] = useState("free");
  const [amount, setAmount] = useState(0);

  const axiosSecure = useAxiosSecure();

  const {
    data: sessions = [],
    refetch,
  } = useQuery({
    queryKey: ["admin-sessions"],
    queryFn: async () => {
      const res = await axiosSecure.get("/admin/sessions");
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  const handleApprove = async () => {
    await axiosSecure.patch(`/admin/sessions/approve/${modalSessionId}`, {
      isPaid,
      amount,
    });
    setModalSessionId(null);
    refetch();
  };

  const handleReject = async (id) => {
    await axiosSecure.delete(`/admin/sessions/reject/${id}`);
    refetch();
  };

  const handleDelete = async (id) => {
    await axiosSecure.delete(`/admin/sessions/${id}`);
    refetch();
  };

  const handleUpdate = async (session) => {
    const updatedTitle = prompt("Enter new session title", session.session_title);
    if (!updatedTitle) return;

    await axiosSecure.patch(`/admin/sessions/update/${session._id}`, {
      session_title: updatedTitle,
    });
    refetch();
  };

  return (
    <div className="p-4 md:p-8">
      <h2 className="text-3xl font-bold mb-6 text-center">All Study Sessions</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {sessions.map((session) => (
          <div
            key={session._id}
            className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            {session.image ? (
              <img
                src={session.image}
                alt={session.session_title}
                className="w-full h-48 object-cover"
              />
            ) : (
              <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
                No Image
              </div>
            )}

            <div className="p-4">
              <h3 className="text-lg font-semibold mb-1">{session.session_title}</h3>

              <p className="mb-1">
                <span className="font-medium">Status:</span>{" "}
                <span
                  className={
                    session.status === "approved"
                      ? "text-green-600"
                      : session.status === "pending"
                      ? "text-yellow-500"
                      : "text-red-600"
                  }
                >
                  {session.status}
                </span>
              </p>

              <p className="mb-3">
                <span className="font-medium">Fee:</span> {session.session_fee ?? 0}
              </p>

              {session.status === "pending" && (
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setModalSessionId(session._id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded transition-all"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleReject(session._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded transition-all"
                  >
                    Reject
                  </button>
                </div>
              )}

              {session.status === "approved" && (
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleUpdate(session)}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-1 rounded transition-all"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => handleDelete(session._id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 rounded transition-all"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Approval Modal */}
      {modalSessionId && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm">
            <h3 className="text-xl font-bold mb-4 text-center">Approve Session</h3>

            <select
              className="border border-gray-300 p-2 w-full mb-3 rounded"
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
                className="border border-gray-300 p-2 w-full mb-3 rounded"
                onChange={(e) => setAmount(e.target.value)}
              />
            )}

            <div className="flex justify-end gap-2">
              <button
                onClick={handleApprove}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
              >
                Confirm
              </button>
              <button
                onClick={() => setModalSessionId(null)}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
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
