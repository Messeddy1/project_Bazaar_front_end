import Stars from "../common/Icons/Stars";
import Image from "./Image";

/* eslint-disable react/prop-types */
export default function CardReveiw({ review }) {
  return (
    <div className="rounded-lg bg-primary p-6 shadow-2xl sm:p-8">
      <div className="flex flex-col items-center gap-4">
        <div className="w-full h-full ">
          <Image
            source={
              review.product.images[0].images && review.product.images[0].images
            }
            altitude={review.product.name}
            className={"object-fill h-50 w-full rounded-2xl"}
          />
        </div>
        <div className="flex justify-center gap-0.5 text-primary">
          {[...Array(5)].map((_, i) => (
            <span key={i}>
              {i < Math.floor(review.rating) ? (
                <Stars className="text-yellow-400 text-2xl" />
              ) : (
                <Stars className="text-gray-300 text-2xl" />
              )}
            </span>
          ))}
        </div>

        <p className="mt-0.5 text-lg font-medium text-light">
     {
        review.user ?` ${review.user.first_name +" "+ review.user.last_name}` : "Anonymous"
     }
        </p>
      </div>

      <p className="mt-4 text-sm text-light opacity-75">{review.comment}</p>
    </div>
  );
}
