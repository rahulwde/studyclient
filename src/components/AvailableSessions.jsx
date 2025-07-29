import React from "react";
import { Link } from "react-router";
import dayjs from "dayjs";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../hooks/useAxiosSecure";
 
const AvailableSessions = () => {
  const axiosSecure = useAxiosSecure();

  const {
    data: sessions = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["featuredSessions"],
    queryFn: async () => {
      const res = await axiosSecure.get("/featuredSessions");
      return res.data;
    },
  });

  if (isLoading) {
    return (
      <div className="text-center py-20 text-xl text-gray-500 font-medium">
        Loading featured sessions...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-20 text-lg text-red-500 font-semibold">
        Error fetching sessions: {error.message}
      </div>
    );
  }

  if (sessions.length === 0) {
    return (
      <div className="text-center py-20 text-lg text-red-500 font-semibold">
        No featured sessions available at the moment.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-center text-indigo-600 mb-10">
        Featured Study Sessions
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {sessions.map((session) => (
          <div
            key={session._id}
            className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transform hover:scale-[1.02] transition duration-300"
          >
            <img
              src={session.image}
              alt={session.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-5 flex flex-col justify-between h-64">
              <div className="mb-4">
                <h3 className="text-lg font-bold text-gray-800">
                  {session.title}
                </h3>
                <p className="text-sm text-gray-600">
                  By <span className="font-medium">{session.tutorName}</span>
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Starts: {dayjs(session.registrationStart).format("MMM D, YYYY")}
                </p>
                <p
                  className={`mt-2 text-sm font-semibold ${
                    session.status === "approved"
                      ? "text-green-600"
                      : "text-yellow-500"
                  }`}
                >
                  Status: {session.status}
                </p>
              </div>
              <Link
                to={`/studySession/${session._id}`}
                className="inline-block text-center bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-full"
              >
                Read More
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AvailableSessions;