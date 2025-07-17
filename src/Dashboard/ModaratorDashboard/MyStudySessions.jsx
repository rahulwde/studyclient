 import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { Button } from "@mui/material";
import Swal from "sweetalert2";
import { AuthContext } from "../../components/Context/AuthContext";
import { use } from "react";

const MyStudySessions = () => {
 const {user}= use(AuthContext)
 console.log(user?.email)
  const axiosSecure = useAxiosSecure();
  // console.log(user.displayName)
  // Loading fallback
   
  const { data: sessions = [], refetch } = useQuery({
    queryKey: ["mySessions", user.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/sessions?tutorEmail=${user?.email}`);
      return res.data;
    },
    enabled: !!user?.email,
  });

  const handleResendRequest = async (session) => {
    const { _id, status, ...newSession } = session;
    newSession.status = "pending";
    delete newSession._id;

    try {
      await axiosSecure.post("/sessions", newSession);
      Swal.fire("Requested", "Session resent for approval.", "success");
      refetch();
    } catch (err) {
      Swal.fire("Error", err.message, "error");
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4 text-center">My Study Sessions</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {sessions
          .filter(session => session.status === "approved" || session.status === "rejected")
          .map((session) => (
            <div key={session._id} className="border rounded-lg shadow p-4 space-y-2">
              <h3 className="text-xl font-semibold">{session.sessionTitle}</h3>
              <p>{session.description}</p>
              <p className="text-sm text-gray-600">
                Status:{" "}
                <span
                  className={`font-medium ${
                    session.status === "rejected" ? "text-red-500" : "text-green-600"
                  }`}
                >
                  {session.status}
                </span>
              </p>

              {session.status === "rejected" && (
                <Button
                  onClick={() => handleResendRequest(session)}
                  variant="contained"
                  size="small"
                  color="primary"
                >
                  Resend Request
                </Button>
              )}
            </div>
          ))}
      </div>
    </div>
  );
};

export default MyStudySessions;
