/* eslint-disable react/prop-types */
import { Link, useNavigate } from "react-router-dom";
import SaveTage from "./SaveTage";
import SoldOutTag from "./SoldOutTag";
import Heart from "../common/Icons/heart";
import { Fragment, useEffect, useState } from "react";
import Image from "./Image";
import Stars from "../common/Icons/Stars";
import {
  useGetWishListQuery,
  useAddToWishListMutation,
} from "../../store/Api/WIshlistApi";
import Spinner from "./Spinner";
import { useSelector } from "react-redux";
import { selectUser } from "../../store/AuthSlice";
import { toast } from "react-toastify";

const CardProduct = ({ product }) => {
  const { user } = useSelector(selectUser);
  const navigate = useNavigate();
  const { data: wishlist, refetch } = useGetWishListQuery();
  const [addToWishList, { isLoading: wishlistLoading }] =
    useAddToWishListMutation();
  const [userWishlist, setUserWishlist] = useState([]);

  useEffect(() => {
    if (wishlist) {
      setUserWishlist(wishlist);
    }
  }, [wishlist]);
  const isProductInWishList = (productId) => {
    return (
      Array.isArray(userWishlist.wishlits) &&
      userWishlist?.wishlits[0]?.products?.find((item) => item.id === productId)
    );
  };

  const handaleClick = async (id) => {
    const formdata = new FormData();
    formdata.append("product_id", id);
    if (!user) {
      navigate("/login");
      return;
    }
    try {
      await addToWishList(formdata);
      await refetch();
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  return (
    <div
      className={`group relative px-5  pb-5 bg-light rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg`}
    >
      <Link to={`/product/details/${product.id}`} className="block">
        <div className="relative aspect-square">
          <Image
            source={
        (product.images[0].images && product.images[0].images) || ""
            }
            altitude={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <span className="absolute top-2 left-2 bg-primary text-light px-2 py-1 text-xs font-semibold rounded-md">
            {product.category.name}
          </span>
        </div>

        <div className="p-4">
          <h3 className="text-lg font-semibold text-start text-primary mb-2">
            {product.name}
          </h3>

          <div className="flex items-center justify-between mb-2">
            <p className="text-sm">Only: {product.quantity} In Stock</p>
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <span key={i}>
                  {i < Math.floor(product.average_rating) ? (
                    <Stars className="text-yellow-400" />
                  ) : (
                    <Stars className="text-gray-300" />
                  )}
                </span>
              ))}
              <span className="text-sm ml-2">({product.reviews.length})</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            {product.discount ? (
              <Fragment>
                <span className="text-primary font-bold mr-2">
                  ${product.price_after_discount}
                </span>
                <span className="text-dark line-through">${product.price}</span>
              </Fragment>
            ) : (
              <span className="text-dark font-bold">
                ${product.price}
              </span>
            )}
          </div>
        </div>
      </Link>
      <button
        type="button"
        value={isProductInWishList(product.id) ? "remove" : "add"}
        onClick={() => handaleClick(product.id)}
        className="absolute top-10 right-2  px-2 py-2 rounded  cursor-pointer"
      >
        {isProductInWishList(product.id) ? (
          wishlistLoading ? (
            <Spinner />
          ) : (
            <Heart className={"text-2xl text-red-600"} />
          )
        ) : wishlistLoading ? (
          <Spinner />
        ) : (
          <Heart className={"text-2xl text-gray-500"} />
        )}
      </button>

      <Link to={`/product/details/${product.id}`}>
        
        <button
          type="button"
          className="w-full  bg-primary  text-white py-2 rounded-md mt-2 cursor-pointer "
        >
          {"Show details"}
        </button>
      </Link>

      {/* Discount and Sold Out Tags */}

      {product.quantity === 0 ? (
        <SoldOutTag />
      ) : (
        product.discount > 0 && (
          <SaveTage discount={product.discount} />
        )
      )}
    </div>
  );
};

export default CardProduct;
