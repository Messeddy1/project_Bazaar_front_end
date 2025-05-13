import { useState, useEffect, useCallback } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { useLocation } from "react-router-dom";
import CheckoutForm from "../pages/CheckoutForm";
import { useAddPyamentMutation } from "../store/Api/PaymentApi";
import Spinner from "../components/ui/Spinner";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const PaymentPage = () => {
  const [clientSecret, setClientSecret] = useState("");
  const [addPyament,{isLoading}] = useAddPyamentMutation();
  const orderId = new URLSearchParams(useLocation().search).get("orderId");

  const fetchClientSecret = useCallback(async () => {
    if (!orderId) return;

    try {
      const { clientSecret } = await addPyament({ orderId }).unwrap();
      setClientSecret(clientSecret);
    } catch (err) {
      console.error("Failed to get client secret:", err);
    }
  }, [orderId, addPyament]);

  useEffect(() => {
    fetchClientSecret();
  }, [fetchClientSecret]);
  if (isLoading) {
    return (
      <Spinner
      className={"flex items-center justify-center h-screen "}
      spinnerClassName={"w-20 h-20"}
    />
    );
  }
  return (
        <div className="min-h-screen flex items-center"> 
         <div className="mx-auto flex-grow-1 max-w-xl shadow-2xl rounded px-4 py-16 sm:px-6 lg:px-8 bg-white">
        <h2 className="text-2xl font-bold text-center">
          Complete Your Payment
        </h2>

        {clientSecret && (
          <Elements stripe={stripePromise} options={{ clientSecret }}>
            <CheckoutForm />
          </Elements>
        )}
      </div>
      </div>   
  );
};

export default PaymentPage;
