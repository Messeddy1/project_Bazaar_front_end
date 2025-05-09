import { Link } from "react-router-dom";
import Trash from "../components/common/Icons/Trash";
import {
  useGetcartlistQuery,
  useRemoveFrocartlistMutation,
  useUpdateCartlistMutation,
} from "../store/Api/CartlistApi";
import { Fragment, useEffect, useState } from "react";
import Image from "../components/ui/Image";
import { toast } from "react-toastify";
export default function CartList() {
  const { data: cart, refetch } = useGetcartlistQuery();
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
  }, [cart]);

  const handaleQuantity = async (e, id) => {
    const cart = {
      id: id,
      quantity: Number(e.target.value),
    };

    try {
      await updateCartlist(cart).unwrap();
      await refetch();
    } catch (error) {
      toast.error("Failed to update Your Cart");
      
    }
  };
  const handleRemove = async (id) => {
    try {
      await removeFrocartlist(id).unwrap();
      await refetch();
    } catch (error) {
      toast.error("Failed to remove item from cart");
    }
  };
  return (
    <div className="max-h-screen p-5 overflow-x-auto ">
      <table className="min-w-full divide-y  text-sm text-left text-light">
        <thead className="text-xs text-third uppercase bg-secondary">
          <tr>
            <th scope="col" className="px-6 py-3">
              Product Details
            </th>
            <th scope="col" className="px-6 py-3">
              Quantity
            </th>
            <th scope="col" className="px-6 py-3">
              Price
            </th>
            <th scope="col" className="px-6 py-3">
              Total
            </th>
            <th scope="col" className="px-6 py-3">
              Action
            </th>
          </tr>
        </thead>
        <tbody className="bg-secondary">
          {cartList.length > 0 ? (
            cartList.map((item) => (
              <tr key={item.id} className="border-b">
                <td className="px-6 py-3 flex items-center gap-2">
                  <Image
                    source={item.product.images[0].images}
                    altitude={item.product.name}
                    className="w-12 h-12 rounded"
                  />
                  <span>{item.product.name}</span>
                  <span className="text-xs text-light opacity-80">
                    {item.product.category.name}
                  </span>
                  {item.color && (
                    <Fragment>
                      <span>color:</span>
                      <span
                        style={{ background: item.color.hex_code }}
                        className="h-8 w-8 rounded-full border"
                      ></span>
                    </Fragment>
                  )}
                  {item.size && (
                    <span className="text-xs text-light opacity-80">
                      Size: {item.size.name}
                    </span>
                  )}
                </td>
                <td className="px-6 py-3 ">
                  <input
                    onChange={(e) => handaleQuantity(e, item.id)}
                    className="w-11 border-2 p-1"
                    type="number"
                    name="quantity"
                    defaultValue={item.quantity}
                    id="quantity"
                    min={1}
                    max={item.product.quantity}
                  />
                </td>
                <td className="px-6 py-3">
                  {item.product.price_after_discount} MAD
                </td>
                <td className="px-6 py-3">
                  {(item.product.price_after_discount * item.quantity).toFixed(
                    2
                  )}{" "}
                  MAD
                </td>
                <td className="px-6 py-3">
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="px-6 py-3 text-center text-light">
                Your cart is empty
              </td>
            </tr>
          )}
        </tbody>
        <tfoot>
          <tr className="bg-secondary font-semibold">
            <td colSpan="4" className="px-6 py-3 text-right">
              Total:
            </td>
            <td className="px-6 py-3">{totalPrice} MAD</td>
          </tr>
        </tfoot>
      </table>

      <div className="mt-4 flex justify-between">
        <Link to="/store" className="bg-red-600 text-white px-4 py-2 rounded">
          Continue Shopping
        </Link>
        {cartList.length > 0 && (
          <Link
            to={"/delivery-address"}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Checkout
          </Link>
        )}
      </div>
    </div>
  );
}
