import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import React, { useState, useContext } from "react";
import { useParams, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { AuthContext } from "../../components/Context/AuthContext";

const PaymentForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = useAxiosSecure();
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [error, setError] = useState("");

  const { data: sessionInfo = {}, isLoading } = useQuery({
    queryKey: ["session", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/sessions/${id}`);
      return res.data;
    },
  });
  console.log(sessionInfo)

  if (isLoading)
    return (
      <p className="text-center text-white mt-10">Loading session info...</p>
    );

  const amount = parseFloat(sessionInfo?.session_fee || 0);
  const amountCents = Math.round(amount * 100);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);
    if (!card) return;

    const { error: cardError, paymentMethod } =
      await stripe.createPaymentMethod({
        type: "card",
        card,
      });

    if (cardError) {
      setError(cardError.message);
      return;
    }

    setError("");

    const res = await axiosSecure.post("/create-payment-intent", {
      amountCents,
      id,
    });

    const clientSecret = res.data.clientSecret;

    const result = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: card,
        billing_details: {
          name: user.displayName,
          email: user.email,
        },
      },
    });

    if (result.error) {
      console.error(result.error.message);
      setError(result.error.message);
    } else if (result.paymentIntent.status === "succeeded") {
      const paymentData = {
        id,
        email: user.email,
        amount,
        transactionId: result.paymentIntent.id,
        paymentMethod: result.paymentIntent.payment_method_types,
        paymentStatus: "paid",
      };
   console.log(sessionInfo)
      // ✅ Save payment info
      const paymentRes = await axiosSecure.post("/payments", paymentData);

      // ✅ Save booked session info
      const bookedSession = {
        sessionId: id,
        sessionTitle: sessionInfo.title,
        tutorName: sessionInfo.tutorName,
        tutorEmail: sessionInfo.tutorEmail,
        studentEmail: user.email,
        studentName: user.displayName,
        sessionFee: amount,
        transactionId: result.paymentIntent.id,
        status: "booked",
        bookedAt: new Date(),
        paymentStatus: "paid", 
        
      };

      const bookedRes = await axiosSecure.post(
        "/bookedSessions",
        bookedSession
      );

      if (paymentRes.data.insertedId && bookedRes.data.insertedId) {
        Swal.fire({
          icon: "success",
          title: "Payment Successful",
          html: `
            <p>Thank you for your payment!</p>
            <strong>Transaction ID:</strong> <code>${result.paymentIntent.id}</code>
          `,
          confirmButtonText: "Go to My Sessions",
        }).then(() => {
          navigate("/dashboard/myBookedSessions");
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5] flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-white w-full max-w-md p-6 rounded-xl shadow-lg"
      >
        <h2 className="text-2xl font-bold text-center">
          Payment for: {sessionInfo?.title}
        </h2>
        <p className="text-center text-gray-500">
          Amount: <strong>${amount}</strong>
        </p>

        <CardElement className="p-3 border rounded-md" />
        {error && <p className="text-red-500">{error}</p>}

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded disabled:opacity-50"
          disabled={!stripe || amount <= 0}
        >
          Pay ${amount}
        </button>
      </form>
    </div>
  );
};

export default PaymentForm;
