
import { Link } from "react-router-dom";

const PaymentSuccess = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen ">
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
                <h2 className="text-green-600 text-2xl font-bold mb-4">Payment Successful!</h2>
                <p className="text-gray-700 text-lg mb-6">Thank you for your purchase. Your payment has been processed successfully.</p>
                <Link to="/" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition">
                    Go to Home
                </Link>
            </div>
        </div>
    );
};

export default PaymentSuccess;
