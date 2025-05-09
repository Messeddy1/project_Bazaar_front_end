import { useState } from "react";
import {
  useStripe,
  useElements,
  PaymentElement,
} from "@stripe/react-stripe-js";

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    setLoading(true);

    try {
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/payment-success`,
        },
      });

      if (error) {
        setMessage(error.message || "Payment failed.");
      } else if (paymentIntent?.status === "succeeded") {
        setMessage("Payment successful!");
      } else {
        setMessage("Unexpected payment status.");
      }
    } catch (err) {
      setMessage("Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <PaymentElement />
      <button
        type="submit"
        disabled={!stripe || loading}
        className="bg-blue-600 rounded-lg mt-4 px-4 py-2 text-white text-sm"
      >
        {loading ? "Processing..." : "Complete Payment"}
      </button>

      {message && (
        <p className="mt-2 text-sm text-red-600">{message}</p>
      )}
    </form>
  );
};

export default CheckoutForm;
