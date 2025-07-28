import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
 import { useQuery } from "@tanstack/react-query";
import dayjs from "dayjs";
import Swal from "sweetalert2";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { AuthContext } from "../components/Context/AuthContext";

const SessionDetails = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const { id } = useParams();
  const navigate = useNavigate();
  const [userPayment, setUserPayment] = useState([]);

  // Fetch session details by ID
  const { data: session = {}, isLoading } = useQuery({
    queryKey: ["sessionDetails", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/sessions/${id}`);
      return res.data;
    },
  });

  // Fetch payment info by student email and sessionId
  useEffect(() => {
    if (user?.email) {
      axiosSecure
        .get(`/payments?email=${user.email}&sessionId=${id}`)
        .then((res) => setUserPayment(res.data));
    }
  }, [user, axiosSecure, id]);

  const regClosed = dayjs().isAfter(dayjs(session?.registrationDeadline));
  const isFree = session?.fee === 0;
  const isNotAllowed = !user || user?.role === "admin" || user?.role === "tutor";

  const handleFreeBooking = async () => {
    const booking = {
      sessionId: session._id,
      sessionTitle: session.sessionTitle,
      tutorEmail: session.tutorEmail,
      studentEmail: user?.email,
      studentName: user?.displayName,
      fee: 0,
      status: "booked",
      bookedAt: new Date(),
    };
    const res = await axiosSecure.post("/bookedSession", booking);
    if (res.data.insertedId) {
      Swal.fire("Success", "Session booked successfully", "success");
      setUserPayment([{ status: "free" }]); // mimic payment made
    }
  };

  const handlePaidBooking = () => {
    navigate(`/payment/${session._id}`);
  };

  if (isLoading) return <div className="text-center mt-20">Loading...</div>;
   return (
    <div className="max-w-4xl mx-auto p-6 space-y-6 bg-gray-50 rounded-xl shadow-lg mt-8">
      <img
        src={session?.image}
        alt={session?.sessionTitle}
        className="w-full h-64 object-cover rounded-xl"
      />
      <h2 className="text-3xl font-bold">{session?.sessionTitle}</h2>
      <p className="text-gray-600">{session?.description}</p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-700">
        <p><strong>Tutor:</strong> {session?.tutorName}</p>
        <p><strong>Email:</strong> {session?.tutorEmail}</p>
        <p><strong>Fee:</strong> {session?.session_fee === 0 ? "Free" : `${session?.session_fee} BDT`}</p>
        <p><strong>Duration:</strong> {session?.duration} </p>
        <p><strong>Registration Deadline:</strong> {dayjs(session?.registrationDeadline).format("YYYY-MM-DD")}</p>
        <p><strong>Class Start Date:</strong> {dayjs(session?.classStartDate).format("YYYY-MM-DD")}</p>
      </div>

      {/* Booking button section */}
      <div className="mt-6">
        {regClosed ? (
          <button className="bg-red-400 text-white px-6 py-2 rounded cursor-not-allowed" disabled>
            Registration Closed
          </button>
        ) : isNotAllowed ? (
          <button className="bg-yellow-400 text-white px-6 py-2 rounded cursor-not-allowed" disabled>
            {user?.role === "admin"
              ? "Admins cannot book"
              : user?.role === "tutor"
              ? "Tutors cannot book"
              : "Login as Student to Book"}
          </button>
        ) : userPayment.length > 0 ? (
          <button className="bg-green-500 text-white px-6 py-2 rounded cursor-not-allowed" disabled>
            ✅ Already Booked
          </button>
        ) : isFree ? (
          <button
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
            onClick={handleFreeBooking}
          >
            Book Now (Free)
          </button>
        ) : (
          <button
            className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700"
            onClick={handlePaidBooking}
          >
            Proceed to Payment
          </button>
        )}
      </div>
    </div>
  );
};

export default SessionDetails;
