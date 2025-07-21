import React, { useContext } from "react";
import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import moment from "moment";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { AuthContext } from "../components/Context/AuthContext";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";

const StudySessionDetailsPage = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const { user } = useContext(AuthContext);

  const {
    data: session = {},
    isPending,
    refetch,
  } = useQuery({
    queryKey: ["studySession", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/sessions/${id}`);
      return res.data;
    },
  });

  const { data: reviews = [], refetch: refetchReviews } = useQuery({
    queryKey: ["sessionReviews", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/reviews?sessionId=${id}`);
      return res.data;
    },
  });

  const regClosed = moment().isAfter(moment(session.registrationEndDate));
  const isNotAllowed =
    !user || user?.role === "admin" || user?.role === "tutor";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmitReview = async (data) => {
    const reviewData = {
      sessionId: id,
      rating: parseFloat(data.rating),
      comment: data.comment,
      reviewerName: user?.displayName || "Anonymous",
      reviewerEmail: user?.email,
      createdAt: new Date(),
    };

    try {
      const res = await axiosSecure.post("/reviews", reviewData);
      if (res.data.insertedId) {
        Swal.fire("Thank you!", "Your review has been submitted successfully!", "success");
        reset();
        refetchReviews();
      }
    } catch (err) {
      console.error(err);
      Swal.fire("Error!", "Failed to submit the review.", "error");
    }
  };

  if (isPending) return <p className="text-center text-gray-600">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6 bg-white rounded shadow">
      {/* Image */}
      {session.image && (
        <img
          src={session.image}
          alt={session.title}
          className="w-full h-64 object-cover rounded"
        />
      )}

      {/* Info */}
      <h1 className="text-3xl font-bold">{session.title}</h1>
      <p className="text-gray-600">Tutor: {session.tutorName}</p>
      <p className="text-gray-600">Average Rating: ⭐ {session.avgRating || "No rating"}</p>
      <p className="text-gray-700">{session.description}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
        <p>Registration Start: {moment(session.registrationStartDate).format("LL")}</p>
        <p>Registration End: {moment(session.registrationEndDate).format("LL")}</p>
        <p>Class Start: {moment(session.classStartDate).format("LL")}</p>
        <p>Class End: {moment(session.classEndDate).format("LL")}</p>
        <p>Duration: {session.sessionDuration} days</p>
        <p>
          Fee:{" "}
          {session.registrationFee === 0 ? (
            <span className="text-green-600 font-semibold">Free</span>
          ) : (
            <span className="text-blue-600 font-semibold">${session.registrationFee}</span>
          )}
        </p>
      </div>

      {/* Booking Button */}
      <div className="pt-4">
        {regClosed ? (
          <button
            className="bg-gray-400 text-white px-6 py-2 rounded cursor-not-allowed"
            disabled
          >
            Registration Closed
          </button>
        ) : isNotAllowed ? (
          <button
            className="bg-yellow-400 text-white px-6 py-2 rounded cursor-not-allowed"
            disabled
          >
            Login as Student to Book
          </button>
        ) : (
          <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded">
            Book Now
          </button>
        )}
      </div>

      {/* Reviews */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Reviews</h2>
        {reviews.length === 0 ? (
          <p className="text-gray-500">No reviews yet.</p>
        ) : (
          reviews.map((review) => (
            <div
              key={review._id}
              className="border border-gray-200 p-4 mb-4 rounded bg-gray-50"
            >
              <p className="text-sm text-gray-600 mb-1">⭐ {review.rating}/5</p>
              <p className="text-gray-800">{review.comment}</p>
              <p className="text-xs text-gray-500 mt-2">By: {review.reviewerName}</p>
            </div>
          ))
        )}
      </div>

      {/* Review Form */}
      {user?.role === "student" && (
        <div className="mt-8 border-t pt-6">
          <h3 className="text-xl font-semibold mb-2">Leave Your Review</h3>
          <form
            onSubmit={handleSubmit(onSubmitReview)}
            className="space-y-4 max-w-lg"
          >
            <div>
              <label className="block mb-1 font-medium">Rating (1 to 5)</label>
              <input
                type="number"
                step="0.1"
                min="1"
                max="5"
                {...register("rating", { required: true })}
                className="border p-2 rounded w-full"
              />
              {errors.rating && <p className="text-red-500 text-sm">Rating is required.</p>}
            </div>

            <div>
              <label className="block mb-1 font-medium">Comment</label>
              <textarea
                {...register("comment", { required: true })}
                className="border p-2 rounded w-full"
                rows={4}
              ></textarea>
              {errors.comment && <p className="text-red-500 text-sm">Comment is required.</p>}
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
            >
              Submit Review
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default StudySessionDetailsPage;
