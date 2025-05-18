/* eslint-disable react/prop-types */
import { Link, useNavigate } from "react-router-dom";
import SaveTage from "./SaveTage";
import SoldOutTag from "./SoldOutTag";
import Heart from "../common/Icons/heart";
import { useEffect, useState } from "react";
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
  const { data: wishlist, refetch } = useGetWishListQuery(undefined, {
    skip: !user,
    refetchOnMountOrArgChange: true,
    refetchOnReconnect: true,
  });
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
      className="group relative bg-white/70 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl 
      transition-all duration-500 overflow-hidden border border-white/20 hover:-translate-y-1"
    >
      <Link to={`/product/details/${product.id}`} className="block">
        {/* Image container */}
        <div className="relative aspect-square overflow-hidden rounded-t-3xl">
          <Image
            source={
              (product.images[0].images && product.images[0].images) || ""
            }
            altitude={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <span
            className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-primary px-4 py-1.5 
            text-sm font-semibold rounded-full shadow-lg border border-primary/10"
          >
            {product.category.name}
          </span>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <h3 className="text-xl font-bold text-gray-800 group-hover:text-primary transition-colors duration-300 line-clamp-2 min-h-[3.5rem]">
            {product.name}
          </h3>

          <div className="flex flex-col gap-3">
            {/* Stock Status */}
            <p
              className={`text-sm inline-flex items-center gap-2 ${
                product.quantity > 0
                  ? "text-green-600 bg-green-50"
                  : "text-red-600 bg-red-50"
              } px-4 py-1.5 rounded-full w-fit`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  product.quantity > 0 ? "bg-green-500" : "bg-red-500"
                }`}
              ></span>
              {product.quantity > 0
                ? `${product.quantity} In Stock`
                : "Out of Stock"}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>
                    {i < Math.floor(product.average_rating) ? (
                      <Stars className="text-yellow-400 w-5 h-5" />
                    ) : (
                      <Stars className="text-gray-200 w-5 h-5" />
                    )}
                  </span>
                ))}
              </div>
              <span className="text-sm text-gray-500">
                ({product.reviews.length} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-end gap-3">
              {product.discount ? (
                <>
                  <div className="flex flex-col">
                    <span className="text-2xl font-bold text-primary">
                      ${product.price_after_discount}
                    </span>
                    <span className="text-sm text-gray-400 line-through">
                      ${product.price}
                    </span>
                  </div>
                  <span className="text-green-500 text-sm font-semibold bg-green-50 px-3 py-1 rounded-full">
                    Save {product.discount}%
                  </span>
                </>
              ) : (
                <span className="text-2xl font-bold text-primary">
                  ${product.price}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>

      {/* Wishlist button */}
      <button
        type="button"
        value={isProductInWishList(product.id) ? "remove" : "add"}
        onClick={() => handaleClick(product.id)}
        className="absolute top-20 left-4 p-3 rounded-full bg-white/90 backdrop-blur-sm 
          shadow-lg hover:bg-white transition-all duration-300 border border-white/20
          hover:scale-110 group/heart"
      >
        {isProductInWishList(product.id) ? (
          wishlistLoading ? (
            <Spinner />
          ) : (
            <Heart className="text-2xl text-red-500" />
          )
        ) : wishlistLoading ? (
          <Spinner />
        ) : (
          <Heart className="text-2xl text-gray-400 group-hover/heart:text-primary transition-colors" />
        )}
      </button>

      {/* Action button */}
      <div className="p-6 pt-0">
        <Link to={`/product/details/${product.id}`}>
          <button
            type="button"
            className="w-full bg-gradient-to-r from-primary to-secondary text-white py-4 rounded-2xl 
              font-bold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 
              transition-all duration-300 relative overflow-hidden group/btn"
          >
            <span className="relative z-10">Show Details</span>
            <div
              className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 
              group-hover/btn:opacity-100 transition-opacity duration-300"
            ></div>
          </button>
        </Link>
      </div>

      {/* Tags */}
      {product.quantity === 0 ? (
        <SoldOutTag />
      ) : (
        product.discount > 0 && <SaveTage discount={product.discount} />
      )}
    </div>
  );
};

export default CardProduct;
