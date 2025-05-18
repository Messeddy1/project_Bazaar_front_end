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
    <div className="min-h-screen p-8 md:px-20 bg-gradient-to-br from-primary to-secondary">
      <h1 className="text-3xl md:text-5xl mb-8 text-secondary font-extrabold tracking-tight drop-shadow-lg">
        My Wishlist
      </h1>
      {userWishlist && userWishlist.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10 mb-8">
          {userWishlist.map((product) => (
            <CardProduct key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center mt-16">
          <h2 className="text-secondary font-bold text-2xl md:text-4xl mb-2">
            You don't have any favorites yet!
          </h2>
          <p className="text-white text-lg">Browse products and add them to your wishlist.</p>
        </div>
      )}
    </div>
  );
}
