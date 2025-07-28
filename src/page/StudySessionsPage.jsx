import { useQuery } from "@tanstack/react-query";
import moment from "moment";
import { Link } from "react-router";
import { useState } from "react";
import useAxiosSecure from "../hooks/useAxiosSecure";
import Loader from "../components/Loader";

const StudySessionsPage = () => {
  const axiosSecure = useAxiosSecure();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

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

  if (isPending) return <Loader />;
  if (isError) return <p className="text-center text-red-500">{error.message}</p>;

  // Pagination logic
  const totalPages = Math.ceil(sessions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentSessions = sessions.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="px-4 md:px-10 py-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentSessions.map((session) => {
          const regClosed = moment().isAfter(moment(session.registrationEndDate));
          return (
            <div
              key={session._id}
              className="bg-white rounded-xl shadow-md overflow-hidden transform transition duration-300 hover:scale-[1.02] hover:shadow-xl"
            >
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
                  className={`font-semibold mb-3 transition-colors duration-200 ${
                    regClosed ? "text-red-500" : "text-green-600"
                  }`}
                >
                  {regClosed ? "Closed" : "Ongoing"}
                </p>

                <Link
                  to={`/studySession/${session._id}`}
                  className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-all duration-200"
                >
                  Read More
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination Buttons */}
      <div className="flex justify-center mt-8 space-x-2">
        {[...Array(totalPages)].map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentPage(idx + 1)}
            className={`px-4 py-2 rounded-md font-medium border ${
              currentPage === idx + 1
                ? "bg-blue-600 text-white"
                : "bg-white text-blue-600 border-blue-600 hover:bg-blue-100"
            } transition-all duration-200`}
          >
            {idx + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default StudySessionsPage;
