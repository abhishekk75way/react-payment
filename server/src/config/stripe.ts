import Stripe from "stripe";

const secretKey = process.env.STRIPE_SECRET_KEY as string;

const stripe = new Stripe(secretKey);

export default stripe;