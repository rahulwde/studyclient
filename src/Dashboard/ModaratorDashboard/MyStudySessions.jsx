import React, { useState, useContext } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import Swal from 'sweetalert2';
import { AuthContext } from '../../components/Context/AuthContext';
import UploadMaterialModal from './UploadMaterialForm';
import { motion } from 'framer-motion';

const MyStudySessions = () => {
  const { user } = useContext(AuthContext);
  const [openModal, setOpenModal] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);

  const { data: sessions = [], refetch } = useQuery({
    queryKey: ['my-sessions', user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axios.get(`http://localhost:5000/sessions?email=${user.email}`);
      return res.data;
    },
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
        Swal.fire('✅ Request Sent', 'Session resent for approval', 'success');
        refetch();
      }
    } catch (error) {
      console.error(error);
      Swal.fire('❌ Error', 'Failed to resend session', 'error');
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6  text-center">📘 My Study Sessions</h2>

      {sessions.length === 0 ? (
        <p className="text-gray-300 text-center">No sessions found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sessions.map((session, index) => {
            const status = session.status?.toLowerCase();

            return (
              <motion.div
                key={session._id}
                className="bg-[#2f2f50] text-white rounded-xl shadow-md overflow-hidden"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4, type: 'spring' }}
                whileHover={{ scale: 1.02 }}
              >
                {session.image ? (
                  <img
                    src={session.image}
                    alt={session.title}
                    className="w-full h-48 object-cover"
                  />
                ) : (
                  <div className="w-full h-48 bg-gray-700 flex items-center justify-center text-gray-400">
                    No Image
                  </div>
                )}

                <div className="p-4">
                  <h3 className="text-xl font-semibold mb-2">{session.title}</h3>
                  <p className="mb-1">
                    <span className="font-semibold">Status:</span>{' '}
                    <span
                      className={
                        status === 'approved'
                          ? 'text-green-400'
                          : status === 'rejected'
                          ? 'text-red-400'
                          : 'text-yellow-400'
                      }
                    >
                      {status}
                    </span>
                  </p>
                  <p className="mb-3">
                    <span className="font-semibold">Duration:</span> {session.duration}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {status === 'rejected' && (
                      <button
                        onClick={() => handleResend(session)}
                        className="bg-blue-600 hover:bg-blue-700 transition-colors duration-200 px-4 py-2 rounded text-white"
                      >
                        🔁 Resend for Approval
                      </button>
                    )}
                    {status === 'approved' && (
                      <button
                        onClick={() => {
                          setSelectedSession(session);
                          setOpenModal(true);
                        }}
                        className="bg-green-600 hover:bg-green-700 transition-colors duration-200 px-4 py-2 rounded text-white"
                      >
                        📁 Upload Materials
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      <UploadMaterialModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        session={selectedSession}
        user={user}
      />
    </div>
  );
};

export default MyStudySessions;
