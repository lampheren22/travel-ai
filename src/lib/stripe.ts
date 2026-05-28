import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-05-27.dahlia",
  typescript: true,
});

export const PLANS = {
  pro: {
    name: "Pro",
    priceId: process.env.STRIPE_PRO_PRICE_ID!,
    price: 19,
  },
  elite: {
    name: "Elite",
    priceId: process.env.STRIPE_ELITE_PRICE_ID!,
    price: 49,
  },
} as const;

export type PlanId = keyof typeof PLANS;
