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
    refetchOnMountOrArgChange: true,
    refetchOnReconnect: true,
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
    <div className="flex flex-wrap  mx-6 py-5 items-center ">
      <div className="w-full md:w-1/4 flex flex-col items-center text-secondary bg-third mb-5 shadow-2xl p-5 rounded-full">
        <Truck />
        <h3 className="mt-3 ">Welcome</h3>
        <p className="text-center">
          You are 30 seconds away from completing your order!
        </p>
        <Link
          to={"/cartlist"}
          className="mt-4 px-6 py-2 bg-secondary text-primary rounded-full shadow-2xl shadow-black"
        >
          Go back
        </Link>
      </div>

      <div className="w-full md:w-3/4 flex justify-center">
        <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-3xl">
          <div className="text-center mb-4">
            <h4 className="text-gray-700 text-lg font-semibold">
              Delivery Details
            </h4>
          </div>
          <form id="deliveryform" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <input
                  onChange={handleChange}
                  type="text"
                  id="city"
                  className="w-full border rounded px-3 py-2"
                  placeholder="City"
                />
                {isError && (
                  <p className="text-red-600 text-sm">
                    {error.data && error.data.errors && error.data.errors.city}
                  </p>
                )}
              </div>
              <div>
                <input
                  onChange={handleChange}
                  type="text"
                  id="zip"
                  className="w-full border rounded px-3 py-2"
                  placeholder="Zip"
                />
                {isError && (
                  <p className="text-red-600 text-sm">
                    {error.data && error.data.errors && error.data.errors.zip}
                  </p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <input
                  onChange={handleChange}
                  type="text"
                  id="address"
                  className="w-full border rounded px-3 py-2"
                  placeholder="Address"
                />
                {isError && (
                  <p className="text-red-600 text-sm">
                    {error.data &&
                      error.data.errors &&
                      error.data.errors.address}
                  </p>
                )}
              </div>
              <div>
                <input
                  onChange={handleChange}
                  type="text"
                  id="phone_number"
                  className="w-full border rounded px-3 py-2"
                  placeholder="phone number"
                  name="phone_number"
                />
                {isError && (
                  <p className="text-red-600 text-sm">
                    {error.data &&
                      error.data.errors &&
                      error.data.errors.phone_number}
                  </p>
                )}
              </div>
            </div>
            <div className="text-right">
              <button
                type="submit"
                className="bg-primary cursor-pointer w-full text-white px-6 py-2 rounded-full shadow"
              >
                {isLoading ? <Spinner /> : "Place order"}
              </button>
            </div>
          </form>
          <div className="flex flex-col  bg-white text-primary p-12 rounded-lg shadow-2xl ">
            <div className="flex justify-between items-center">
              <p>Items:</p>
              <p>{cart && cart.length}</p>
            </div>
            <div className="flex font-extrabold text-black  justify-between items-center">
              <p>Total:</p>
              <p>{totalPrice} MAD</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
