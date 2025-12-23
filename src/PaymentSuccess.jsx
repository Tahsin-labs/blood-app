import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import useAxios from "./UseAxios";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const axiosInstance = useAxios();
  const [paymentInfo, setPaymentInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!sessionId) return;

    axiosInstance
      .post(`/success-payment?session_id=${sessionId}`)
      .then((res) => {
        setPaymentInfo(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch payment info.");
        setLoading(false);
      });
  }, [axiosInstance, sessionId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <p className="text-xl font-semibold text-gray-700">
          Processing your donation...
        </p>
      </div>
    );
  }

  if (error || !paymentInfo?.success) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100 flex-col">
        <h1 className="text-3xl font-bold text-red-600">Payment Failed!</h1>
        <p className="mt-2 text-gray-700">
          {error || "Please try again or contact support."}
        </p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-red-100 to-red-200 p-4">
      <div className="bg-white rounded-3xl shadow-xl max-w-md w-full p-8 text-center transform transition-transform hover:scale-105">
        {/* Success Icon */}
        <div className="w-20 h-20 mx-auto bg-green-500 rounded-full flex items-center justify-center shadow-lg">
          <span className="text-white text-4xl font-bold">✓</span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-green-600 mt-4">
          Thank You for Your Donation!
        </h1>
        <p className="text-gray-700 mt-2 mb-6">
          Your generous contribution will help save lives. We appreciate your
          support!
        </p>

        
        {/* <div className="text-left space-y-2 mb-6 bg-gray-50 p-4 rounded-lg">
          <p>
            <span className="font-semibold">Amount Donated:</span>{" "}
            ${paymentInfo.amount || "N/A"}
          </p>
          <p>
            <span className="font-semibold">Transaction ID:</span>{" "}
            {paymentInfo.transactionId || "N/A"}
          </p>
          <p>
            <span className="font-semibold">Payment Status:</span>{" "}
            {paymentInfo.payment_status || "N/A"}
          </p>
          <p>
            <span className="font-semibold">Donor Email:</span>{" "}
            {paymentInfo.donorEmail || "N/A"}
          </p>
          <p>
            <span className="font-semibold">Date:</span>{" "}
            {new Date(paymentInfo.paidAt).toLocaleString() || "N/A"}
          </p>
        </div> */}

        {/* Back to Home Button */}
        <button
          onClick={() => (window.location.href = "/")}
          className="bg-red-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-600 transition"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccess;
