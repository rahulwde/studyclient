// ViewSessionsForMaterials.jsx
import {  use, useState } from "react";
import { useQuery } from "@tanstack/react-query";
 
import StudyMaterialsBySession from "./StudyMaterialsBySession";
import { AuthContext } from "../../components/Context/AuthContext";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const ViewSessionsForMaterials = () => {
  const { user } = use(AuthContext);
  const axiosSecure = useAxiosSecure();
  const [selectedSessionId, setSelectedSessionId] = useState(null);

  const { data: bookedSessions = [] } = useQuery({
    queryKey: ["bookedSessions", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/bookedSessions?email=${user.email}`);
      return res.data;
    },
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 text-white">
      <h2 className="text-2xl font-bold mb-4">📚 Your Booked Study Sessions</h2>
      {bookedSessions.length === 0 ? (
        <p>No sessions booked yet.</p>
      ) : (
        <ul className="space-y-3">
          {bookedSessions.map((session) => (
            <li key={session._id} className="border p-4 rounded bg-[#222]">
              <h3 className="text-lg font-semibold">{session.title}</h3>
              <button
                onClick={() => setSelectedSessionId(session.sessionId)}
                className="mt-2 px-4 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                View Study Materials
              </button>
            </li>
          ))}
        </ul>
      )}

      {selectedSessionId && (
        <div className="mt-6">
          <StudyMaterialsBySession sessionId={selectedSessionId} />
        </div>
      )}
    </div>
  );
};

export default ViewSessionsForMaterials;
