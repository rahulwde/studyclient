import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import dayjs from "dayjs";
import Swal from "sweetalert2";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { AuthContext } from "../components/Context/AuthContext";
import useUserRole from "../hooks/useUserRole";

const SessionDetails = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const { id } = useParams();
  const navigate = useNavigate();
  const [userPayment, setUserPayment] = useState([]);
  const { role } = useUserRole();

  const [reviews, setReviews] = useState([]);
  const [userReview, setUserReview] = useState("");

  // Fetch session details
  const { data: session = {}, isLoading } = useQuery({
    queryKey: ["sessionDetails", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/sessions/${id}`);
      return res.data;
    },
  });

  // Fetch payment info
  useEffect(() => {
    if (user?.email) {
      axiosSecure
        .get(`/payments?email=${user.email}&sessionId=${id}`)
        .then((res) => setUserPayment(res.data));
    }
  }, [user, axiosSecure, id]);

  // Fetch reviews
  useEffect(() => {
    axiosSecure.get(`/reviews?sessionId=${id}`).then((res) => setReviews(res.data));
  }, [axiosSecure, id]);

  const regClosed = dayjs().isAfter(dayjs(session?.registrationDeadline));
  const isFree = session?.session_fee === 0;
  const isNotAllowed = role === "admin" || role === "tutor";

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
      setUserPayment([{ status: "free" }]);
    }
  };

  const handlePaidBooking = () => {
    navigate(`/payment/${session._id}`);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!userReview.trim()) return;

    const reviewData = {
      sessionId: id,
      reviewerEmail: user?.email,
      reviewerName: user?.displayName,
      comment: userReview,
      createdAt: new Date(),
    };

    try {
      const res = await axiosSecure.post("/reviews", reviewData);
      if (res.data.insertedId) {
        Swal.fire("Thanks!", "Review submitted successfully", "success");
        setReviews([reviewData, ...reviews]);
        setUserReview("");
      }
    } catch (error) {
      if (error.response?.status === 400) {
        Swal.fire("Oops!", error.response.data.message, "warning");
      } else {
        Swal.fire("Error", "Failed to submit review", "error");
      }
    }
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
        <p><strong>Fee:</strong> {isFree ? "Free" : `${session?.session_fee} BDT`}</p>
        <p><strong>Duration:</strong> {session?.duration}</p>
        <p><strong>Registration Deadline:</strong> {dayjs(session?.registrationDeadline).format("YYYY-MM-DD")}</p>
        <p><strong>Class Start Date:</strong> {dayjs(session?.classStartDate).format("YYYY-MM-DD")}</p>
      </div>

      {/* Booking Buttons */}
      <div className="mt-6">
        {regClosed ? (
          <button className="bg-red-400 text-white px-6 py-2 rounded cursor-not-allowed" disabled>
            Registration Closed
          </button>
        ) : isNotAllowed ? (
          <button className="bg-yellow-400 text-white px-6 py-2 rounded cursor-not-allowed" disabled>
            {role === "admin"
              ? "Admins cannot book"
              : role === "tutor"
              ? "Tutors cannot book"
              : "Login as Student to Book"}
          </button>
        ) : userPayment.length > 0 ? (
          <button className="bg-green-500 text-white px-6 py-2 rounded cursor-not-allowed">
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

      {/* Review Section */}
     <div className="mt-10 border-t pt-6">
  <h3 className="text-2xl font-semibold mb-4">Reviews</h3>

  {/* Show review form only if student + already booked */}
  {user && role === "student" && (
    <form onSubmit={handleReviewSubmit} className="mb-6 space-y-3">
      <textarea
        className="w-full p-3 border border-gray-300 rounded"
        rows="4"
        placeholder="Write your review here..."
        value={userReview}
        onChange={(e) => setUserReview(e.target.value)}
        required
      ></textarea>
      <button
        type="submit"
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
      >
        ✅ Submit Your Review
      </button>
    </form>
  )}

  {/* Display reviews */}
  <div className="space-y-4">
    {reviews.length === 0 ? (
      <p className="text-gray-500">No reviews yet. Be the first to write one!</p>
    ) : (
      reviews.map((review, idx) => (
        <div
          key={idx}
          className="p-4 border border-gray-200 rounded shadow-sm bg-white"
        >
          <div className="text-sm font-semibold text-indigo-700">
            👤 {review.reviewerName}
          </div>
          <div className="text-xs text-gray-500 mb-2">
            {dayjs(review.createdAt).format("YYYY-MM-DD HH:mm")}
          </div>
          <p className="text-gray-800">{review.comment}</p>
        </div>
      ))
    )}
  </div>
</div>

    </div>
  );
};

export default SessionDetails;
