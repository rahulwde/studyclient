import React from "react";
import { useQuery } from "@tanstack/react-query";
import moment from "moment";
 import { Link } from "react-router";
import useAxiosSecure from "../hooks/useAxiosSecure";

const StudySessionsPage = () => {
  const axiosSecure = useAxiosSecure();

  const {
    data: sessions = [],
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["studySessions"],
    queryFn: async () => {
      const res = await axiosSecure.get("/sessions/approved");
      return res.data;
    },
  });

  if (isPending) return <p className="text-center text-gray-600">লোড হচ্ছে...</p>;
  if (isError) return <p className="text-center text-red-500">ত্রুটি: {error.message}</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {sessions.map((session) => {
        const regClosed = moment().isAfter(moment(session.registrationEndDate));
        return (
          <div
            key={session._id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            {/* Image */}
            {session.image ? (
              <img
                src={session.image}
                alt={session.title}
                className="w-full h-48 object-cover"
              />
            ) : (
              <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
                No Image
              </div>
            )}

            <div className="p-4">
              <h2 className="text-xl font-bold mb-2">{session.title}</h2>

              <p className="text-gray-600 mb-2">
                {session?.description
                  ? session.description.slice(0, 100) + "..."
                  : "No description available"}
              </p>

              <p
                className={`font-semibold mb-2 ${
                  regClosed ? "text-red-500" : "text-green-600"
                }`}
              >
                {regClosed ? "Closed" : "Ongoing"}
              </p>

              <Link
                to={`/studySession/${session._id}`}
                className="inline-block mt-2 text-blue-600 underline hover:text-blue-800"
              >
                বিস্তারিত দেখুন
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StudySessionsPage;
