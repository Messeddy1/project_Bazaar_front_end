import { Link } from "react-router-dom";
import Trash from "../components/common/Icons/Trash";
import {
  useGetcartlistQuery,
  useRemoveFrocartlistMutation,
  useUpdateCartlistMutation,
} from "../store/Api/CartlistApi";
import { useEffect, useState } from "react";
import Image from "../components/ui/Image";
import { toast } from "react-toastify";
import { useSelector, useDispatch } from "react-redux";
import { selectUser } from "../store/AuthSlice";

export default function CartList() {
  const { user } = useSelector(selectUser);
  const dispatch = useDispatch();
  const { data: cart, refetch } = useGetcartlistQuery(
    undefined,
    { skip: !user }
  );
  const [updateCartlist] = useUpdateCartlistMutation();
  const [removeFrocartlist] = useRemoveFrocartlistMutation();
  const [cartList, setCartList] = useState([]);

  const totalPrice = cartList
    .reduce(
      (acc, item) => acc + item.product.price_after_discount * item.quantity,
      0
    )
    .toFixed(2);

  useEffect(() => {
    document.title = "Cart - BAZAAR";
    if (cart) {
      setCartList(cart.cartItems);
    }
  }, [cart, dispatch]);

  const handaleQuantity = async (e, id) => {
    const newQuantity = Number(e.target.value);
    // Optimistically update UI
    setCartList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
    const cart = {
      id: id,
      quantity: newQuantity,
    };
    try {
      await updateCartlist(cart).unwrap();
      // Optionally refetch or do nothing (UI already updated)
    } catch (error) {
      // Revert change if API fails
      setCartList((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, quantity: prev.find(i => i.id === id)?.quantity || 1 } : item
        )
      );
      toast.error("Failed to update Your Cart");
    }
  };

  const handleRemove = async (id) => {
    // Optimistically remove item from UI
    const prevCartList = cartList;
    setCartList((prev) => prev.filter((item) => item.id !== id));
    try {
      await removeFrocartlist(id).unwrap();
      // Refetch cart to ensure state and header are in sync
      if (typeof refetch === 'function') {
        await refetch();
      }
    } catch (error) {
      // Revert change if API fails
      setCartList(prevCartList);
      toast.error("Failed to remove item from cart");
    }
  };

  return (
    <div className=" py-10 px-2 md:px-0">
      <div className="container-fluid mx-auto">
        <div className="row flex justify-center">
          <div className="col-lg-10 offset-lg-1 w-full md:w-5/6 lg:w-4/5">
            <div className=" bg-white rounded shadow p-4">
              <div className=" text-2xl font-semibold mb-4">
                Shopping Cart
                <small className="ml-2 text-base text-gray-500">
                  ({cartList.length} item{cartList.length !== 1 && "s"} in your cart)
                </small>
              </div>
              <div className="">
                <ul className="  bg-white">
                  {cartList.length > 0 ? (
                    cartList.map((item) => (
                      <li className=" clearfix flex flex-col md:flex-row items-start md:items-center p-4 border-b last:border-b-0" key={item.id}>
                        <div className=" w-32 h-32 flex-shrink-0 mr-4 mb-4 md:mb-0">
                          <Link to={`/product/details/${item.product.id}`}>
                            <Image
                              source={item.product.images[0].images}
                              altitude={item.product.name}
                              className="w-full h-full object-cover rounded"
                            />
                          </Link>
                        </div>
                        <div className=" flex flex-col md:flex-row flex-1 justify-between w-full">
                          <div className="cart_item_name  mb-2 md:mb-0 md:ml-6">
                            <div className=" text-gray-500">Name</div>
                            <div className=" text-lg">{item.product.name}</div>
                            <div className="text-xs text-gray-400">{item.product.category.name}</div>
                          </div>
                          {item.color && (
                            <div className="  mb-2 md:mb-0 md:ml-6">
                              <div className=" text-gray-500">Color</div>
                              <div className=" flex items-center">
                                <span
                                  style={{ backgroundColor: item.color.hex_code }}
                                  className="inline-block w-5 h-5 rounded-full border mr-2"
                                ></span>
                                {item.color.name}
                              </div>
                            </div>
                          )}
                          {item.size && (
                            <div className="  mb-2 md:mb-0 md:ml-6">
                              <div className=" text-gray-500">Size</div>
                              <div className="">{item.size.name}</div>
                            </div>
                          )}
                          <div className="  mb-2 md:mb-0 md:ml-6">
                            <div className=" text-gray-500">Quantity</div>
                            <input
                              onChange={(e) => handaleQuantity(e, item.id)}
                              className=" w-16 border rounded p-1 text-center"
                              type="number"
                              name="quantity"
                              defaultValue={item.quantity}
                              id="quantity"
                              min={1}
                              max={item.product.quantity}
                            />
                          </div>
                          <div className="  mb-2 md:mb-0 md:ml-6 text-right">
                            <div className=" text-gray-500">Price</div>
                            <div className="">{item.product.price_after_discount} MAD</div>
                          </div>
                          <div className="  md:ml-6 text-right">
                            <div className=" text-gray-500">Total</div>
                            <div className="">
                              {(item.product.price_after_discount * item.quantity).toFixed(2)} MAD
                            </div>
                          </div>
                          <div className="  md:ml-6 text-right">
                            <button
                              onClick={() => handleRemove(item.id)}
                              className="text-red-500 hover:text-red-700 ml-2"
                              title="Remove"
                            >
                              <Trash />
                            </button>
                          </div>
                        </div>
                      </li>
                    ))
                  ) : (
                    <li className=" p-4 text-center text-gray-500">Your cart is empty</li>
                  )}
                </ul>
              </div>
              <div className=" mt-8 flex justify-end items-center    bg-white px-4 py-3">
                <div className=" text-gray-500 mr-4">Order Total:</div>
                <div className=" text-xl font-semibold">{totalPrice} MAD</div>
              </div>
              <div className=" mt-8 flex flex-col md:flex-row justify-end gap-4">
                <Link
                  to="/store"
                  className="button  border border-gray-400 text-gray-500 bg-white px-8 py-2 rounded hover:border-primary hover:text-primary transition"
                >
                  Continue Shopping
                </Link>
                {cartList.length > 0 && (
                  <Link
                    to="/delivery-address"
                    className="button  bg-green-700 text-white px-8 py-2 rounded hover:opacity-80 transition"
                  >
                    Checkout
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
