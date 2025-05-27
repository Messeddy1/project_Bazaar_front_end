import CardCategory from "../components/ui/CardCategory";
import CardProduct from "../components/ui/CardProduct";
import Banner from "../components/layout/Banner";
import Review from "../components/layout/Review";
import Section from "../components/layout/Section";
import { Fragment, useEffect, useState } from "react";
import { useGetCategoryQuery } from "../store/Api/Admin/CategoryApi";
import Spinner from "../components/ui/Spinner";
import { useGetFeauterdProductsQuery } from "../store/Api/Admin/ProductsApi";
import { useGetReviewsQuery } from "../store/Api/ReviewsApi";
import { getCsrfToken } from "../store/Axios/Axios";

export default function Home() {

  const { data: allcategory, isLoading } = useGetCategoryQuery();
  const { data: feauterd } = useGetFeauterdProductsQuery();
  const { data: review } = useGetReviewsQuery();
  const [product, setproduct] = useState([]);
  const [category, setcategory] = useState([]);
  const [reviews, setReviews] = useState([]);
  useEffect(() => {
    getCsrfToken()
    document.title = "Home - BAZAAR";
    if (review) {
      setReviews(review.Reviews);
    }
    if (feauterd) {
      setproduct(feauterd.products);
    }
    if (allcategory) {
      setcategory(allcategory.data);
    }
  }, [allcategory, feauterd, review]);

  if (isLoading)
    return (
      <Spinner
        className={"flex items-center justify-center h-screen"}
        spinnerClassName={"w-20 h-20"}
      />
    );
  return (
    <Fragment>
      <Banner />
      <div className="text-center mt-3 space-y-2 px-2 md:px-12">
        <div className="mx-auto max-w-2xl text-center mb-16 p-8 rounded-2xl bg-white/70 backdrop-blur-lg shadow-lg">
          <p className="mt-2 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            EXPLORE OUR CATEGORY
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5 lg:gap-8 mb-5">
          {category &&
            category.length > 0 &&
            category.map((category) => (
              <CardCategory key={category.id} category={category} />
            ))}
        </div>
        <div className="mx-auto max-w-2xl text-center mb-16 p-8 rounded-2xl bg-white/70 backdrop-blur-lg shadow-lg">
          <p className="mt-2 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Feauterd Products
          </p>
        </div>
        <div className="grid grid-cols-1  gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-8 mb-5">
          {product &&
            product.length > 0 &&
            product.map((product) => (
              <CardProduct key={product.id} product={product} />
            ))}
        </div>
        <div>
          <Review reviews={reviews} />
        </div>
        <div className=" pb-5">
          <Section />
        </div>
      </div>
    </Fragment>
  );
}
