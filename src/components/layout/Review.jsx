/* eslint-disable react/prop-types */
import CardReview from "../ui/CardReveiw";
export default function Review({ reviews }) {
  return ( 
    <section className="bg-light mt-5 rounded-lg ">
      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <h2 className="text-center text-2xl lg:text-4xl font-bold tracking-tight text-primary ">
          Read trusted reviews from our customers
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-8">
          {reviews &&
            reviews.length &&
            reviews.map((review, index) => (
              <CardReview key={index} review={review} />
            ))}
        </div>
      </div>
    </section>
  );
}
