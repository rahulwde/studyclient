import { useContext } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router"; 
import Swal from "sweetalert2";
import { AuthContext } from "../../components/Context/AuthContext";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const MyBookedSessions = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  // ✅ Fetch booked sessions
  const { data: bookedSessions = [], isLoading } = useQuery({
    queryKey: ["bookedSessions", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/bookedSessions?email=${user.email}`);
      return res.data;
    },
  });
console.log(bookedSessions)
  // ✅ Mutation to delete a booked session
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await axiosSecure.delete(`/bookedSessions/${id}`);
      return res.data;
    },
    onSuccess: () => {
      Swal.fire("Deleted!", "Your booking has been removed.", "success");
      queryClient.invalidateQueries(["bookedSessions", user?.email]);
    },
    onError: () => {
      Swal.fire("Error!", "Failed to delete the session.", "error");
    },
  });

  // ✅ Handle Delete
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to undo this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteMutation.mutate(id);
      }
    });
  };

  if (isLoading) return <p className="text-center mt-10 text-white">Loading...</p>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6 text-white">My Booked Study Sessions</h2>

      {bookedSessions.length === 0 ? (
        <p className="text-gray-300">You haven’t booked any sessions yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden shadow">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="text-left py-3 px-4">#</th>
                <th className="text-left py-3 px-4">Title</th>
                <th className="text-left py-3 px-4">Tutor</th>
                <th className="text-left py-3 px-4">Fee</th>
                <th className="text-left py-3 px-4">Booked Date</th>
                <th className="text-left py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookedSessions.map((session, index) => (
                <tr key={session._id} className="border-t hover:bg-gray-100">
                  <td className="py-3 px-4">{index + 1}</td>
                  <td className="py-3 px-4">{session.sessionTitle}</td>
                  <td className="py-3 px-4">{session.tutorName}</td>
                  <td className="py-3 px-4">
                    {session.fee === 0 ? "Free" : `৳${session.sessionFee}`}
                  </td>
                  <td className="py-3 px-4">
                    {new Date(session.bookedAt).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 space-x-2">
                    <Link
                      to={`/dashboard/bookedSessionDetails/${session._id}`}
                      className="bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700 transition"
                    >
                      View
                    </Link>
                    <button
                      onClick={() => handleDelete(session._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyBookedSessions;
