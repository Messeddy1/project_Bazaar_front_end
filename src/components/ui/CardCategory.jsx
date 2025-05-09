/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";

export default function CardCategory({ category }) {
  return (
    <Link
      to="/store"
      className="group relative block bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition duration-300 w-full max-w-md mx-auto"
    >
      <img
        alt={category.name}
        src={category.photo}
        className="w-full h-60 object-cover transition-opacity duration-300 group-hover:opacity-70"
      />

      <div className="p-5">
        <p className="text-xs uppercase tracking-widest text-gray-400">
          Category
        </p>

        <h2 className="text-lg font-bold text-white">{category.name}</h2>

        <p className="mt-3 text-sm text-gray-300 group-hover:text-gray-200 transition duration-300 line-clamp-3">
          {category.description}
        </p>
      </div>
    </Link>
  );
}
