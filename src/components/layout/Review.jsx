/* eslint-disable react/prop-types */
import CardReview from "../ui/CardReveiw";
import PropTypes from "prop-types";

Review.propTypes = {
  reviews: PropTypes.arrayOf(
    PropTypes.shape({
      rating: PropTypes.number.isRequired,
      comment: PropTypes.string.isRequired,
      product: PropTypes.object.isRequired,
      user: PropTypes.object,
    })
  ).isRequired,
};

export default function Review({ reviews }) {
  const stats = [
    {
      label: "Total Reviews",
      value: reviews?.length || 0,
    },
    {
      label: "Average Rating",
      value: reviews?.length
        ? (
            reviews.reduce((acc, review) => acc + review.rating, 0) /
            reviews.length
          ).toFixed(1)
        : 0,
    },
    {
      label: "Products Reviewed",
      value: reviews?.length
        ? new Set(reviews.map((review) => review.product.id)).size
        : 0,
    },
    {
      label: "Happy Customers",
      value: reviews?.filter((review) => review.rating >= 4)?.length || 0,
    },
  ];

  if (!reviews || reviews.length === 0) {
    return null;
  }

  return (
    <section className="relative overflow-hidden py-24">
      {/* Background with enhanced blur effect */}
      <div className="fixed inset-0 -z-10">
        <div
          className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-light/5"
          style={{ backdropFilter: "blur(100px)" }}
        />

        {/* Animated gradient orbs */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
        <div className="absolute top-0 -right-4 w-72 h-72 bg-secondary/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-light/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header with glass effect */}
        <div className="mx-auto max-w-2xl text-center mb-16 p-8 rounded-2xl bg-white/30 backdrop-blur-lg shadow-lg">
          <p className="mt-2 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Read trusted reviews from our customers
          </p>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Discover what our community has to say about their shopping
            experience
          </p>
        </div>

        {/* Review Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="animate-fadeIn"
              style={{
                animationDelay: `${index * 150}ms`,
              }}
            >
              <CardReview review={review} />
            </div>
          ))}
        </div>

        {/* Review Stats with enhanced glass effect */}
        <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center rounded-2xl bg-white/40 backdrop-blur-xl p-8 shadow-lg ring-1 ring-white/50 transition-all duration-300 hover:bg-white/50 hover:shadow-xl"
            >
              <dt className="text-base leading-7 text-gray-600">
                {stat.label}
              </dt>
              <dd className="text-3xl font-semibold tracking-tight text-primary">
                {stat.value}
              </dd>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
