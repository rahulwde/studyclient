import React, { use, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import Swal from 'sweetalert2';
import { AuthContext } from '../../components/Context/AuthContext';
import UploadMaterialModal from './UploadMaterialForm';

const MyStudySessions = () => {
  const { user } = use(AuthContext);
  const [openModal, setOpenModal] = useState(false);
const [selectedSession, setSelectedSession] = useState(null);

  const { data: sessions = [], refetch } = useQuery({
    queryKey: ['my-sessions', user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axios.get(`http://localhost:5000/sessions?email=${user.email}`);
      return res.data;
    }
  });

  const handleResend = async (session) => {
    const resendData = {
      title: session.title,
      tutorName: session.tutorName,
      tutorEmail: session.tutorEmail,
      sessionDescription: session.sessionDescription,
      registrationStart: session.registrationStart,
      registrationEnd: session.registrationEnd,
      classStart: session.classStart,
      classEnd: session.classEnd,
      sessionDuration: session.sessionDuration,
      fee: session.fee,
    };

    try {
      const res = await axios.post(`http://localhost:5000/sessions`, resendData);
      if (res.data.insertedId) {
        Swal.fire("✅ Request Sent", "Session resent for approval", "success");
        refetch();
      }
    } catch (error) {
      console.error(error);
      Swal.fire("❌ Error", "Failed to resend session", "error");
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-white">📘 My Study Sessions</h2>
      {sessions.length === 0 ? (
        <p className="text-gray-300">No sessions found.</p>
      ) : (
        <div className="space-y-6">
          {sessions.map((session) => {
            const status = session.status?.toLowerCase();

            return (
              <div key={session._id} className="border border-gray-700 bg-[#2f2f50] p-5 rounded-md shadow text-white">
                <h3 className="text-xl font-semibold mb-1">{session.title}</h3>
                <p><span className="font-semibold">Status:</span>{" "}
                  <span className={
                    status === "approved" ? "text-green-400" :
                    status === "rejected" ? "text-red-400" : "text-yellow-400"
                  }>
                    {status}
                  </span>
                </p>
                <p><span className="font-semibold">Duration:</span> {session.sessionDuration}</p>

                {status === "rejected" && (
                  <button
                    onClick={() => handleResend(session)}
                    className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                    🔁 Resend for Approval
                  </button>
                )}
                {status === "approved" && (
  <>
    <button
      onClick={() => {
        setSelectedSession(session);
        setOpenModal(true);
      }}
      className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 ml-3"
    >
      📁 Upload Materials
    </button>
  </>
)}<UploadMaterialModal
  isOpen={openModal}
  onClose={() => setOpenModal(false)}
  session={selectedSession}
  user={user}
/>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyStudySessions;
