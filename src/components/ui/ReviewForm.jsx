/* eslint-disable react/prop-types */
import { useState } from "react";

const ReviewForm = ({ onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const handleSubmit = () => {
    if (!rating || !comment) return;
    onSubmit({ rating, comment });
    setRating(0);
    setComment("");
  };
  const cancelBtn = () => {
    setRating(0);
    setComment("");
  };
  return (
    <div className="w-full mb-5  p-4 bg-secondary shadow-md rounded-lg">
      <h2 className="text-2xl text-primary font-semibold mb-4">
        Leave a Review
      </h2>
      <div className="flex space-x-1 mb-4">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            onClick={() => setRating(star)}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={star <= rating ? "yellow" : "gray"}
            className="w-8 h-8 cursor-pointer"
          >
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        ))}
      </div>
      <textarea
        className="w-full p-2 border rounded mb-4"
        rows="4"
        placeholder="Write your review here..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      ></textarea>
      <div className="flex justify-center items-center space-x-2">
        <button
          onClick={handleSubmit}
          className="w-full bg-primary text-secondary cursor-pointer py-2 rounded hover:bg-third"
        >
          Submit Review
        </button>
        <button
          onClick={cancelBtn}
          className="w-full bg-secondary text-primary cursor-pointer border-1 py-2 rounded hover:bg-primary hover:text-secondary"
        >
          Cancel Review
        </button>
      </div>
    </div>
  );
};

export default ReviewForm;
