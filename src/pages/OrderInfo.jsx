import Truck from "../components/common/Icons/Truck";

import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAddOrderMutation } from "../store/Api/Admin/OrdersApi";
import Spinner from "../components/ui/Spinner";
import { useGetcartlistQuery } from "../store/Api/CartlistApi";
import { toast } from "react-toastify";
import { selectUser } from "../store/AuthSlice";
import { useSelector } from "react-redux";

export default function OrderInfo() {
  const [addOrder, { isLoading, error, isError }] = useAddOrderMutation();
  const { user } = useSelector(selectUser);
  const { data: cartlist } = useGetcartlistQuery(undefined, {
    skip: !user,
  });
  const navigate = useNavigate();
  const [form, setForm] = useState({
    phone_number: "",
    address: "",
    city: "",
    zip: "",
  });
  const [cart, setCart] = useState([]);
  useEffect(() => {
    if (cartlist) {
      setCart(cartlist.cartItems);
    }
  }, [cartlist]);

  const totalPrice = cart
    .reduce(
      (acc, item) => acc + item.product.price_after_discount * item.quantity,
      0
    )
    .toFixed(2);
  const handleChange = (e) => {
    setForm((prev) => {
      return {
        ...prev,
        [e.target.id]: e.target.value,
      };
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await addOrder(form).unwrap();
      const orderId = response.order.id;
      document.getElementById("deliveryform").reset();
      setForm({});
      navigate(`/checkout?orderId=${orderId}`);
    } catch (error) {
      toast.error("Error adding order:", error);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Welcome Section */}
          <div className="lg:col-span-1">
            <div className="bg-white/60 rounded-2xl shadow-lg overflow-hidden">
              <div className="p-8 flex flex-col items-center">
                <div className="bg-primary p-6 rounded-full mb-6">
                  <Truck className="w-12 h-12 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                  Welcome!
                </h3>
                <p className="text-gray-600 text-center mb-6">
                  You&apos;re just moments away from completing your order!
                </p>
                <Link
                  to="/cartlist"
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-primary hover:bg-primary/90 transition-all duration-200"
                >
                  Back to Cart
                </Link>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="mb-8">
                <h4 className="text-2xl font-semibold text-gray-800 text-center">
                  Delivery Details
                </h4>
                <p className="text-gray-500 text-center mt-2">
                  Please fill in your delivery information
                </p>
              </div>

              <form
                id="deliveryform"
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <input
                      onChange={handleChange}
                      type="text"
                      id="city"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200"
                      placeholder="City"
                    />
                    {isError && (
                      <p className="mt-2 text-sm text-red-600">
                        {error.data?.errors?.city}
                      </p>
                    )}
                  </div>
                  <div>
                    <input
                      onChange={handleChange}
                      type="text"
                      id="zip"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200"
                      placeholder="ZIP Code"
                    />
                    {isError && (
                      <p className="mt-2 text-sm text-red-600">
                        {error.data?.errors?.zip}
                      </p>
                    )}
                  </div>
                  <div>
                    <input
                      onChange={handleChange}
                      type="text"
                      id="address"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200"
                      placeholder="Address"
                    />
                    {isError && (
                      <p className="mt-2 text-sm text-red-600">
                        {error.data?.errors?.address}
                      </p>
                    )}
                  </div>
                  <div>
                    <input
                      onChange={handleChange}
                      type="text"
                      id="phone_number"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200"
                      placeholder="Phone Number"
                    />
                    {isError && (
                      <p className="mt-2 text-sm text-red-600">
                        {error.data?.errors?.phone_number}
                      </p>
                    )}
                  </div>
                </div>

                {/* Order Summary */}
                <div className="mt-8 p-6 bg-gray-50 rounded-xl">
                  <h5 className="text-lg font-semibold text-gray-800 mb-4">
                    Order Summary
                  </h5>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-gray-600">
                      <span>Items:</span>
                      <span className="font-medium">{cart?.length}</span>
                    </div>
                    <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                      <span className="text-lg font-semibold text-gray-800">
                        Total:
                      </span>
                      <span className="text-lg font-bold text-primary">
                        {totalPrice} MAD
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-4 bg-primary text-white text-lg font-semibold rounded-xl hover:bg-primary/90 focus:ring-4 focus:ring-primary/20 transition-all duration-200 flex items-center justify-center"
                  disabled={isLoading}
                >
                  {isLoading ? <Spinner /> : "Place Order"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
