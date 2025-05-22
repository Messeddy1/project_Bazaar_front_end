/* eslint-disable react/prop-types */
import CardReview from "../ui/CardReveiw";
import PropTypes from 'prop-types';

Review.propTypes = {
  reviews: PropTypes.arrayOf(
    PropTypes.shape({
      rating: PropTypes.number.isRequired,
      comment: PropTypes.string.isRequired,
      product: PropTypes.object.isRequired,
      user: PropTypes.object
    })
  ).isRequired
};

export default function Review({ reviews }) {
  console.log(reviews);
  
  const stats = [
    {
      label: "Total Reviews",
      value: reviews?.length || 0
    },
    {
      label: "Average Rating",
      value: reviews?.length ? (reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length).toFixed(1) : 0
    },
    {
      label: "Products Reviewed",
      value: reviews?.length ? new Set(reviews.map(review => review.product_id)).size : 0
    },
    {
      label: "Happy Customers",
      value: reviews?.filter(review => review.rating >= 4)?.length || 0
    }
  ];

  if (!reviews || reviews.length === 0) {
    return null;
  }

  return (
    <section className="relative overflow-hidden py-24">

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16 p-8 rounded-2xl bg-white/70 backdrop-blur-lg shadow-lg">
          <p className="mt-2 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Read trusted reviews from our customers
          </p>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Discover what our community has to say about their shopping experience
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {reviews.map((review, index) => (
            <div 
              key={index}
              className="animate-fadeIn"
              style={{
                animationDelay: `${index * 150}ms`
              }}
            >
              <CardReview review={review} />
            </div>
          ))}
        </div>
        <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="flex flex-col items-center justify-center rounded-2xl bg-white/40 backdrop-blur-xl p-8 shadow-lg ring-1 ring-white/50 transition-all duration-300 hover:bg-white/50 hover:shadow-xl"
            >
              <dt className="text-base leading-7 text-gray-600">{stat.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight text-primary">{stat.value}</dd>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
