import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-primary">
    <h1 className="text-4xl font-bold text-red-600">Not Found</h1>
    <p className="mt-4 text-lg text-dark">You Are lost !</p>
    <Link
      to="/" 
      className="mt-6 text-light bg-dark py-2 px-4  rounded-lg font-medium text-lg"
    >
      Go to Home
    </Link>
  </div>
  )
}
