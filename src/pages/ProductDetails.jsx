import { Fragment, useEffect, useState } from "react";
import { useGetProductByIdQuery } from "../store/Api/Admin/ProductsApi";
import { useNavigate, useParams } from "react-router-dom";
import {
  useAddToWishListMutation,
  useGetWishListQuery,
} from "../store/Api/WIshlistApi";
import Heart from "../components/common/Icons/heart";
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
  const { data: wishlist, refetch: refetchWishlist } = useGetWishListQuery(undefined, {
    skip: !user,
    refetchOnMountOrArgChange: true
  });

  const [addToWishList, { isLoading: wishlistLoading }] = useAddToWishListMutation();
  const [addToCartlist, { isLoading }] = useAddToCartlistMutation();
  
  const { refetch: refetchCartList } = useGetcartlistQuery(undefined, {
    skip: !user,
    refetchOnMountOrArgChange: true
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
    <div className="max-w-screen mx-auto px-4 sm:px-6 lg:px-8 py-12 mb-5 text-secondary min-h-screen">
      <div className="flex flex-col lg:flex-row gap-8 bg-white p-5 rounded-md shadow-lg text-primary">
        <div className="lg:w-2/3">
          <div className="relative h-96 lg:h-[500px] overflow-hidden rounded-lg ">
            <Image
              source={
                (oneProduct &&
                  oneProduct.images &&
                  oneProduct?.images[selectedImage]?.images) ||
                ""
              }
              altitude={oneProduct.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="mt-4 p-4 grid grid-cols-4 gap-2">
            {oneProduct &&
              oneProduct.images &&
              oneProduct.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`h-34 rounded-lg overflow-hidden ${
                    selectedImage === index ? "ring-2 ring-secondary" : ""
                  }`}
                >
                  <Image
                    source={img.images || ""}
                    altitude={`${oneProduct.name} view ${index + 1}`}
                    className="w-full h-full bg-cover"
                  />
                </button>
              ))}
          </div>
        </div>

        <div className="lg:w-1/3 lg:p-5 lg:border-s-2 ">
          <p className="mt-4 text-lg text-secondary">
            {oneProduct && oneProduct.category && oneProduct.category.name}
          </p>
          <h1 className="text-3xl font-bold text-secondary">
            {oneProduct.name}
          </h1>
          <div className="mt-4">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-secondary">
                ${oneProduct.price_after_discount}
              </span>

              <span className="ml-2 text-lg text-secondary line-through">
                ${oneProduct.price}
              </span>
            </div>

            <div className="flex items-center mt-2">
              {[...Array(5)].map((_, i) => (
                <span key={i}>
                  {i < Math.floor(oneProduct.average_rating) ? (
                    <Stars className="text-yellow-400" />
                  ) : (
                    <Stars className="text-gray-300" />
                  )}
                </span>
              ))}
              <span className="text-sm">
                (
                {oneProduct.reviews &&
                  oneProduct.reviews &&
                  oneProduct.reviews.length}
                )
              </span>
            </div>
          </div>
          {(oneProduct.colors && oneProduct.colors.length) > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-medium text-secondary">Color</h3>
              <div className="flex space-x-2 mt-2">
                {oneProduct.colors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setSelectedColor(color.id)}
                    className={`w-8 h-8 rounded-full border-2 ${
                      selectedColor === color.id ? "ring-2 ring-secondary" : ""
                    }`}
                    style={{ backgroundColor: color.hex_code }}
                    aria-label={color}
                  />
                ))}
              </div>
            </div>
          )}
          {oneProduct.sizes && oneProduct.sizes.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-medium text-secondary">Size</h3>
              <div className="grid grid-cols-4 gap-2 mt-2">
                {oneProduct.sizes.map((size) => (
                  <button
                    key={size.id}
                    onClick={() => setSelectedSize(size.id)}
                    className={`py-2 text-sm font-medium rounded-md ${
                      selectedSize === size.id
                        ? "bg-primary text-secondary"
                        : "bg-secondary text-primary"
                    }`}
                  >
                    {size.name}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="mt-6">
            <h3 className="text-sm font-medium text-secondary">Quantity</h3>
            <div className="flex items-center mt-2">
              <button
                onClick={() => handleQuantityChange("decrement")}
                className="p-2 rounded-md bg-secondary"
              >
                <i className="fa-solid fa-minus"></i>
              </button>
              <span className="mx-4 text-lg font-medium">{quantity}</span>
              <button
                onClick={() => handleQuantityChange("increment")}
                className="p-2 rounded-md bg-secondary"
              >
                <i className="fa-solid fa-plus"></i>
              </button>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <div>
              <button
                type="button"
                onClick={() => handaleAddToCart(quantity, oneProduct.id)}
                className={`w-full py-3 px-8 rounded-md text-primary font-medium ${
                  oneProduct.quantity > 0
                    ? "bg-secondary  cursor-pointer"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
                disabled={oneProduct.quantity <= 0 || isLoading}
              >
                {isLoading ? (
                  <Spinner spinnerClassName={"w-4 h-4"} />
                ) : (
                  <Fragment>
                    {oneProduct.quantity > 0 ? "Add to Cart" : "Out of Stock"}{" "}
                    <CartShoping className={"text-2xl"} />
                  </Fragment>
                )}
              </button>
            </div>

            <div className="flex space-x-4">
              <button
                type="button"
                disabled={wishlistLoading}
                value={isProductInWishList(oneProduct.id) ? "remove" : "add"}
                onClick={(e) => handaleClick(oneProduct.id, e)}
                className={`flex-1 flex items-center bg-secondary  text-center justify-center py-3 px-8 rounded-md border border-secondary cursor-pointer`}
              >
                {wishlistLoading ? (
                  <Spinner spinnerClassName={"w-4 h-4"} />
                ) : isProductInWishList(oneProduct.id) ? (
                  <Fragment>
                    <span className="text-sm me-2 font-medium text-primary">
                      Remove from Wishlist
                    </span>
                    <Heart className={"text-red-600 text-3xl rounded-full "} />
                  </Fragment>
                ) : (
                  <Fragment>
                    <span className="text-sm me-2  font-medium text-primary">
                      Add to Wishlist
                    </span>
                    <i
                      className="fa-regular fa-heart 
                           text-3xl  rounded-full"
                    ></i>
                  </Fragment>
                )}
              </button>
            </div>
          </div>

          <div className="mt-8">
            <button
              onClick={() => setIsDescExpanded(!isDescExpanded)}
              className="text-sm font-medium text-secondary"
            >
              Description {isDescExpanded ? "▼" : "▶"}
            </button>
            {isDescExpanded && (
              <p className="mt-2 text-sm text-secondary">
                {oneProduct.description}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-16 ">
        <ReviewForm onSubmit={handelSubmit} />
        {oneProduct.reviews && oneProduct.reviews.length > 0 && (
          <Fragment>
            <h2 className="text-2xl font-bold text-secondary">
              Customer Reviews
            </h2>
            <div className="mt-6 space-y-6">
              {oneProduct.reviews.map((review) => (
                <div
                  key={review.id}
                  className="border-b bg-secondary rounded-md shadow-2xl p-6"
                >
                  <div className="flex items-center">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <span key={i}>
                          {i < Math.floor(review.rating) ? (
                            <Stars className="text-yellow-400" />
                          ) : (
                            <Stars className="text-gray-300" />
                          )}
                        </span>
                      ))}
                    </div>
                    <p className="ml-2 text-sm font-medium text-primary">
                      {review.user.first_name}
                    </p>
                  </div>
                  <p className="mt-2 text-primary">{review.comment}</p>
                </div>
              ))}
            </div>
          </Fragment>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
