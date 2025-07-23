import React from 'react';
import { useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import moment from 'moment';

const BookedSessionDetailsPage = () => {
  const { id } = useParams(); // book ID from URL
  const axiosSecure = useAxiosSecure();

  const { data: session = {}, isLoading } = useQuery({
    queryKey: ['booked-session', id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/bookedSessions/${id}`);
      return res.data;
    },
  });

  if (isLoading) return <div className="text-center mt-10">Loading session details...</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-3xl font-bold text-center text-indigo-600 mb-4">
          {session.sessionTitle}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700 text-lg">
          <div>
            <strong>Tutor:</strong> {session.tutorName}
          </div>
          <div>
            <strong>Tutor Email:</strong> {session.tutorEmail}
          </div>
          <div>
            <strong>Student:</strong> {session.studentName}
          </div>
          <div>
            <strong>Student Email:</strong> {session.studentEmail}
          </div>
          <div>
            <strong>Fee:</strong> ${session.sessionFee}
          </div>
          <div>
            <strong>Status:</strong> <span className="text-green-600 font-semibold">{session.status}</span>
          </div>
          <div>
            <strong>Transaction ID:</strong> <code>{session.transactionId}</code>
          </div>
          <div>
            <strong>Booking Time:</strong>{' '}
            {moment(session.bookedAt).format('MMMM Do YYYY, h:mm A')}
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => window.history.back()}
            className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
          >
            Back to My Sessions
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookedSessionDetailsPage;
