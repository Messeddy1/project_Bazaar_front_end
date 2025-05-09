import { useEffect, useState } from "react";
import { useGetWishListQuery } from "../store/Api/WIshlistApi";
import CardProduct from "../components/ui/CardProduct";
import Spinner from "../components/ui/Spinner";

export default function WishList() {
  const { data: wishlist, isFetching } = useGetWishListQuery();
  const [userWishlist, setUserWishlist] = useState([]);
  useEffect(() => {
    document.title = "Favorites - BAZAAR";
    if (wishlist) {
      setUserWishlist(wishlist.wishlits[0]?.products);
    }
  }, [wishlist]);
  if (isFetching)
    return (
      <Spinner
        className={"flex items-center justify-center h-screen "}
        spinnerClassName={"w-20 h-20"}
      />
    );

  return (
    <div className="min-h-screen p-6  md:px-12 bg-primary ">
      <h1 className="text-2xl md:text-4xl mb-5 text-white font-bold">My Wishlist</h1>
      {userWishlist?.length >0 ? (
        <div className="grid  grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-8 mb-5">
            {
                userWishlist.map((product)=>(
                    <CardProduct key={product.id} product={product}/>
                ))
            }
        </div>
      ) : (
        <h2 className="text-center text-secondary font-bold text-xl md:text-3xl">You  Do not Have any Favorites Yet! </h2>
      )}
    </div>
  );
}
