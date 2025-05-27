import { Fragment, useEffect, useState } from "react";
import { useGetProductByIdQuery } from "../store/Api/Admin/ProductsApi";
import { useNavigate, useParams } from "react-router-dom";
import {
  useAddToWishListMutation,
  useGetWishListQuery,
} from "../store/Api/WIshlistApi";

import ReviewForm from "../components/ui/ReviewForm";
import { useSelector } from "react-redux";
import { selectUser } from "../store/AuthSlice";
import { useAddReviewMutation } from "../store/Api/ReviewsApi";
import Spinner from "../components/ui/Spinner";
import Image from "../components/ui/Image";
import {
  useAddToCartlistMutation,
  useGetcartlistQuery,
} from "../store/Api/CartlistApi";
import { toast } from "react-toastify";
import Stars from "../components/common/Icons/Stars";
import CartShoping from "../components/common/Icons/CartShoping";
import Heart from "../components/common/Icons/Heart";

const ProductDetails = () => {
  const { user } = useSelector(selectUser);
  const { id } = useParams();
  const {
    data: productbyId,
    isFetching,
    refetch: refetchProducts,
  } = useGetProductByIdQuery(id);
  const [addReview] = useAddReviewMutation();
  const [oneProduct, setOneProduct] = useState([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isDescExpanded, setIsDescExpanded] = useState(false);

  // Skip API calls if no user is logged in
  const { data: wishlist, refetch: refetchWishlist } = useGetWishListQuery(
    undefined,
    {
      skip: !user,
    }
  );

  const [addToWishList, { isLoading: wishlistLoading }] =
    useAddToWishListMutation();
  const [addToCartlist, { isLoading }] = useAddToCartlistMutation();

  const { refetch: refetchCartList } = useGetcartlistQuery(undefined, {
    skip: !user,
  });

  const [userWishlist, setUserWishlist] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (wishlist) {
      setUserWishlist(wishlist);
    }
    if (productbyId) {
      setOneProduct(productbyId.product);
    }
  }, [productbyId, wishlist]);

  const handaleAddToCart = async (quantity, id) => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (oneProduct.colors.length > 0) {
      if (!selectedColor) {
        toast.error("Please select a color");
        return;
      }
    }
    if (oneProduct.sizes.length > 0) {
      if (!selectedSize) {
        toast.error("Please select a size");
        return;
      }
    }
    const cart = {
      quantity: quantity,
      product_id: id,
      color_id: selectedColor,
      size_id: selectedSize,
    };
    try {
      const res = await addToCartlist(cart).unwrap();
      await refetchCartList();
      toast.success(res.message);
    } catch (error) {
      toast.error(error.data.message);
      console.log(error);
    }
  };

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
      await refetchWishlist();
    } catch (error) {
      console.log(error);
    }
  };

  const handelSubmit = async ({ rating, comment }) => {
    if (!user) {
      navigate("/login");
    }
    try {
      await addReview({ rating, comment, id });
      refetchProducts();
    } catch (error) {
      console.log(error);
    }
  };

  const handleQuantityChange = (type) => {
    if (type === "increment" && quantity < oneProduct.quantity)
      setQuantity(quantity + 1);
    if (type === "decrement" && quantity > 1) setQuantity(quantity - 1);
  };
  if (isFetching) {
    return (
      <Spinner
        className={"flex items-center justify-center h-screen "}
        spinnerClassName={"w-20 h-20"}
      />
    );
  }

  return (
    <div className="min-h-screen  relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Main Product Section */}
        <div className="backdrop-blur-xl bg-white/60 rounded-2xl shadow-lg overflow-hidden border border-white/20">
          <div className="flex flex-col lg:flex-row">
            {/* Image Gallery Section */}
            <div className="lg:w-2/3 p-4 lg:p-8">
              <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100/50 backdrop-blur-sm shadow-inner">
                <Image
                  source={oneProduct?.images?.[selectedImage]?.images || ""}
                  altitude={oneProduct.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Thumbnail Gallery */}
              <div className="mt-4 grid grid-cols-4 gap-4">
                {oneProduct?.images?.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative aspect-square overflow-hidden rounded-lg transition-all duration-300 ${
                      selectedImage === index
                        ? "ring-2 ring-primary scale-95"
                        : "hover:ring-2 hover:ring-primary/50"
                    }`}
                  >
                    <Image
                      source={img.images || ""}
                      altitude={`${oneProduct.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info Section */}
            <div className="lg:w-1/3 p-4 lg:p-8 lg:border-l border-white/20 bg-white/60 ">
              {/* Category & Name */}
              <div className="space-y-2">
                <p className="text-primary/90 text-sm font-medium">
                  {oneProduct?.category?.name}
                </p>
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
                  {oneProduct.name}
                </h1>
              </div>

              {/* Pricing & Rating */}
              <div className="mt-6 space-y-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold text-gray-900">
                    ${oneProduct.price_after_discount}
                  </span>
                  {oneProduct.price !== oneProduct.price_after_discount && (
                    <span className="text-lg text-gray-500 line-through">
                      ${oneProduct.price}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Stars
                        key={i}
                        className={
                          i < Math.floor(oneProduct.average_rating)
                            ? "text-yellow-400"
                            : "text-gray-300"
                        }
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    ({oneProduct.reviews?.length || 0} reviews)
                  </span>
                </div>
              </div>

              {/* Color Selection */}
              {oneProduct.colors?.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-sm font-medium text-gray-900 mb-3">
                    Color
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {oneProduct.colors.map((color) => (
                      <button
                        key={color.id}
                        onClick={() => setSelectedColor(color.id)}
                        className={`w-10 h-10 rounded-full relative transition-transform ${
                          selectedColor === color.id
                            ? "ring-2 ring-primary ring-offset-2 scale-110"
                            : "hover:scale-110"
                        }`}
                        style={{ backgroundColor: color.hex_code }}
                      >
                        {selectedColor === color.id && (
                          <span className="absolute inset-0 flex items-center justify-center">
                            <i className="fa-solid fa-check text-white drop-shadow-lg"></i>
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selection */}
              {oneProduct.sizes?.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-sm font-medium text-gray-900 mb-3">
                    Size
                  </h3>
                  <div className="grid grid-cols-4 gap-2">
                    {oneProduct.sizes.map((size) => (
                      <button
                        key={size.id}
                        onClick={() => setSelectedSize(size.id)}
                        className={`py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ${
                          selectedSize === size.id
                            ? "bg-primary text-white shadow-lg ring-2 ring-primary/20"
                            : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                        }`}
                      >
                        {size.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="mt-8">
                <h3 className="text-sm font-medium text-gray-900 mb-3">
                  Quantity
                </h3>
                <div className="flex items-center gap-4 rounded-lg p-2 w-fit">
                  <button
                    onClick={() => handleQuantityChange("decrement")}
                    className="w-8 h-8 flex items-center justify-center rounded-md bg-primary/40 shadow-sm hover:bg-primary hover:text-white transition-colors"
                  >
                    <i className="fa-solid fa-minus text-sm"></i>
                  </button>
                  <span className="text-lg font-medium w-8 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange("increment")}
                    className="w-8 h-8 flex items-center justify-center rounded-md bg-primary/40 shadow-sm hover:bg-primary hover:text-white transition-colors"
                  >
                    <i className="fa-solid fa-plus text-sm"></i>
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 space-y-3">
                <button
                  type="button"
                  onClick={() => handaleAddToCart(quantity, oneProduct.id)}
                  disabled={oneProduct.quantity <= 0 || isLoading}
                  className={`w-full py-3.5 px-8 rounded-xl font-medium text-white flex items-center justify-center gap-3 transition-all duration-300 ${
                    oneProduct.quantity > 0
                      ? "bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
                      : "bg-gray-300 cursor-not-allowed"
                  }`}
                >
                  {isLoading ? (
                    <Spinner spinnerClassName="w-5 h-5" />
                  ) : (
                    <Fragment>
                      {oneProduct.quantity > 0 ? "Add to Cart" : "Out of Stock"}
                      <CartShoping className="text-xl" />
                    </Fragment>
                  )}
                </button>

                <button
                  type="button"
                  disabled={wishlistLoading}
                  onClick={(e) => handaleClick(oneProduct.id, e)}
                  className="w-full py-3.5 px-8 rounded-xl font-medium border-2 flex items-center justify-center gap-3 transition-all duration-300 hover:bg-gray-50"
                >
                  {wishlistLoading ? (
                    <Spinner spinnerClassName="w-5 h-5" />
                  ) : (
                    <Fragment>
                      <span className="text-gray-900">
                        {isProductInWishList(oneProduct.id)
                          ? "Remove from Wishlist"
                          : "Add to Wishlist"}
                      </span>
                      {isProductInWishList(oneProduct.id) ? (
                        <Heart className="text-red-500 text-2xl" />
                      ) : (
                        <i className="fa-regular fa-heart text-2xl"></i>
                      )}
                    </Fragment>
                  )}
                </button>
              </div>

              {/* Description */}
              <div className="mt-8 border-t border-gray-100 pt-8">
                <button
                  onClick={() => setIsDescExpanded(!isDescExpanded)}
                  className="flex items-center justify-between w-full text-left"
                >
                  <span className="text-sm font-medium text-gray-900">
                    Description
                  </span>
                  <i
                    className={`fa-solid fa-chevron-${
                      isDescExpanded ? "up" : "down"
                    } text-gray-500`}
                  ></i>
                </button>
                {isDescExpanded && (
                  <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                    {oneProduct.description}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16 backdrop-blur-xl bg-white/60 rounded-2xl shadow-lg p-6 lg:p-8 border border-white/20">
          <div className="max-w-3xl mx-auto">
            {/* Review Form */}
            <div className="backdrop-blur-sm bg-white/50 rounded-xl p-6 shadow-inner">
              <ReviewForm onSubmit={handelSubmit} />
            </div>

            {oneProduct.reviews?.length > 0 && (
              <div className="mt-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-8 px-2">
                  Customer Reviews ({oneProduct.reviews.length})
                </h2>
                <div className="space-y-6">
                  {oneProduct.reviews.map((review) => (
                    <div
                      key={review.id}
                      className="backdrop-blur-sm bg-white/20 rounded-xl p-6 transition-all duration-300 hover:shadow-md hover:bg-white/60 border border-white/20"
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-10 h-10 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center">
                          <span className="text-primary font-medium">
                            { user ? review.user?.first_name.charAt(0): "U"} 
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                                 { user ? review.user?.first_name: "Unknown"}
                          </p>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Stars
                                key={i}
                                className={
                                  i < Math.floor(review.rating)
                                    ? "text-yellow-400 text-sm"
                                    : "text-gray-300 text-sm"
                                }
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-600">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
