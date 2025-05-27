import { Link } from "react-router-dom";
import PropTypes from "prop-types";

import ImageCategory from "./ImageCategory";
CardCategory.propTypes = {
  category: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    photo: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
};

export default function CardCategory({ category }) {

  
  return (
    <Link
      to={`/store?category=${category.id}`}
      className="group relative block overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-2xl transition-all duration-500 w-full max-w-md mx-auto transform hover:-translate-y-1"
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-light/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />

      {/* Image container with zoom effect */}
      <div className="relative h-72 overflow-hidden">
        <ImageCategory
        source={category.photo}
        altitude={category.name}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Enhanced gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
      </div>

      {/* Content container with enhanced glass effect */}
      <div className="absolute bottom-0 left-0 right-0 p-6 backdrop-blur-md bg-black/30">
        {/* Category label with animated underline */}
        <div className="relative w-fit">
          <p className="text-sm font-medium uppercase tracking-widest text-white mb-2 drop-shadow-lg">
            Category
          </p>
          <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-500" />
        </div>

        {/* Category name with enhanced shadow */}
        <h2 className="text-2xl font-bold text-white drop-shadow-lg group-hover:text-primary/90 transition-colors duration-300">
          {category.name}
        </h2>

        {/* Description with improved contrast */}
        <p className="mt-3 text-sm text-white/90 font-medium opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 line-clamp-2 drop-shadow-lg">
          {category.description}
        </p>

        {/* Animated arrow indicator with better visibility */}
        <div className="mt-4 flex items-center text-white opacity-0 transform -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
          <span className="text-sm font-semibold group-hover:text-primary/90 transition-colors duration-300">
            Explore
          </span>
          <svg
            className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </div>
      </div>

      {/* Decorative corner accent with better visibility */}
      <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-white/50 rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </Link>
  );
}
