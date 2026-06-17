import { CheckCircle, ArrowRight, Home } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-3xl shadow-2xl border border-green-100 p-8 md:p-12 text-center">
          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="bg-green-100 p-5 rounded-full">
              <CheckCircle className="w-20 h-20 text-green-600" />
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Payment Successful 
          </h1>

          <p className="text-lg text-gray-600 mb-8">
            Thank you for your purchase. Your payment has been processed
            successfully and your order is now confirmed.
          </p>

          {/* Session Info */}
          {sessionId && (
            <div className="bg-gray-50 border rounded-xl p-4 mb-8">
              <p className="text-sm text-gray-500 mb-1">
                Transaction Session ID
              </p>
              <p className="font-mono text-xs md:text-sm break-all text-gray-700">
                {sessionId}
              </p>
            </div>
          )}

          {/* Success Card */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="bg-green-50 rounded-xl p-4">
              <h3 className="font-semibold text-green-700">Payment</h3>
              <p className="text-sm text-gray-600">Completed</p>
            </div>

            <div className="bg-blue-50 rounded-xl p-4">
              <h3 className="font-semibold text-blue-700">Order</h3>
              <p className="text-sm text-gray-600">Confirmed</p>
            </div>

            <div className="bg-purple-50 rounded-xl p-4">
              <h3 className="font-semibold text-purple-700">Delivery</h3>
              <p className="text-sm text-gray-600">Processing</p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-xl font-medium transition"
            >
              <Home size={18} />
              Back Home
            </Link>

            <Link
              to="/dashboard/orders"
              className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-medium transition"
            >
              View Orders
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          A confirmation email has been sent to your registered email address.
        </p>
      </div>
    </div>
  );
};

export default PaymentSuccess;