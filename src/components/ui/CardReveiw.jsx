import Stars from "../common/Icons/Stars";
import Image from "./Image";

/* eslint-disable react/prop-types */
export default function CardReveiw({ review }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white p-6 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 sm:p-8">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

      <div className="relative flex flex-col gap-6">
        {/* Product Image with overlay */}
        <div className="aspect-[16/9] overflow-hidden rounded-xl relative">
          <Image
            source={review.product?.images[0]?.images}
            altitude={review.product?.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
        </div>

        {/* Rating Stars */}
        <div className="flex justify-center gap-1">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className="transform transition-transform duration-300 hover:scale-110"
            >
              {i < Math.floor(review.rating) ? (
                <Stars className="text-yellow-400 text-2xl drop-shadow" />
              ) : (
                <Stars className="text-gray-200 text-2xl" />
              )}
            </span>
          ))}
        </div>

        {/* User Info */}
        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {review.user
              ? `${review.user.first_name} ${review.user.last_name}`
              : "Anonymous"}
          </h3>

          {/* Review Comment */}
          <div className="relative">
            <svg
              className="absolute -top-3 left-0 h-6 w-6 text-gray-300 transform -translate-x-full"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <p className="text-gray-600 italic leading-relaxed">
              {review.comment}
            </p>
          </div>
        </div>

        {/* Product Name Badge */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full shadow-lg">
          <p className="text-sm font-medium text-gray-700">
            {review.product?.name}
          </p>
        </div>
      </div>
    </div>
  );
}
