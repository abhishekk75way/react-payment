import { Elements } from "@stripe/react-stripe-js";
import { stripePromise } from "./stripe";
import CheckoutForm from "./CheckoutForm";

export default function App() {
  return (
    <div className="min-h-screen from-indigo-600 to-purple-600 flex items-center justify-center px-4">
      <Elements stripe={stripePromise}>
        <CheckoutForm />
      </Elements>
    </div>
  );
}