import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
    <h1 className="text-4xl font-bold text-red-600">Unauthorized</h1>
    <p className="mt-4 text-lg text-gray-700">You do not have permission to view this page.</p>
    <Link 
      to="/" 
      className="mt-6 text-blue-500 hover:text-blue-700 font-medium text-lg"
    >
      Go to Home
    </Link>
  </div>
  )
}
