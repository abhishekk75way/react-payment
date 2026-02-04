import { useEffect, useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

export default function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();

  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}/api/create-payment`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: 50000 }),
    })
      .then((res) => res.json())
      .then((data) => setClientSecret(data.clientSecret))
      .catch(() => setError("Failed to initialize payment"));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setError(null);

    const { error, paymentIntent } = await stripe.confirmCardPayment(
      clientSecret,
      {
        payment_method: {
          card: elements.getElement(CardElement)!,
        },
      },
    );

    setLoading(false);

    if (error) {
      setError(error.message || "Payment failed");
    } else if (paymentIntent?.status === "succeeded") {
      setSuccess(true);
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6 space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">Secure Checkout</h2>
        <p className="text-gray-500 mt-1">Pay safely using Stripe</p>
      </div>

      <div className="flex justify-between items-center border rounded-lg p-4">
        <div>
          <p className="font-semibold text-gray-800">Pro Plan</p>
          <p className="text-sm text-gray-500">One-time payment</p>
        </div>
        <span className="text-xl font-bold text-indigo-600">₹500</span>
      </div>

      {success ? (
        <div className="text-center text-green-600 font-semibold">
          Payment Successful
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="border rounded-lg p-3 focus-within:ring-2 focus-within:ring-indigo-500 transition">
            <CardElement />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <button
            disabled={!stripe || loading}
            className={`w-full py-3 rounded-lg font-semibold text-white transition
              ${
                loading
                  ? "bg-indigo-400 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700 active:scale-95"
              }`}
          >
            {loading ? "Processing..." : "Pay ₹500"}
          </button>
        </form>
      )}

      <p className="text-xs text-gray-400 text-center">
        🔒 Payments are secured by Stripe
      </p>
    </div>
  );
}
