import { PlansRow, SubscriptionPlan } from "types";
import { env } from "@/env.mjs";

export const pricingData: SubscriptionPlan[] = [
  {
    title: "Free",
    description: "Join the engagement exchange",
    benefits: [
      "Give likes to support other members",
      "Earn credits for your engagement",
      "Use credits to request engagement",
    ],
    limitations: ["Standard monthly engagement cap"],
    prices: {
      monthly: 0,
      yearly: 0,
    },
    stripeIds: {
      monthly: null,
      yearly: null,
    },
  },
  {
    title: "Growth",
    description: "For members growing their reach",
    benefits: [
      "Up to 1,000 likes received each month",
      "Give likes and earn credits",
      "Use credits to request engagement",
      "Secure monthly billing with Stripe",
    ],
    limitations: [],
    prices: {
      monthly: 19.99,
      yearly: 0,
    },
    stripeIds: {
      monthly: env.NEXT_PUBLIC_STRIPE_GROWTH_MONTHLY_PRICE_ID ?? null,
      yearly: null,
    },
  },
  {
    title: "Pro",
    description: "For members with higher engagement goals",
    benefits: [
      "Up to 5,000 likes received each month",
      "Give likes and earn credits",
      "Use credits to request engagement",
      "Secure monthly billing with Stripe",
    ],
    limitations: [],
    prices: {
      monthly: 49.99,
      yearly: 0,
    },
    stripeIds: {
      monthly: env.NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID ?? null,
      yearly: null,
    },
  },
];

export const plansColumns = ["free", "growth", "pro"] as const;

export const comparePlans: PlansRow[] = [
  {
    feature: "Engagement exchange access",
    free: true,
    growth: true,
    pro: true,
    tooltip:
      "Support other members with likes, earn credits, and request engagement.",
  },
  {
    feature: "Monthly engagement cap",
    free: "Standard",
    growth: "1,000 likes",
    pro: "5,000 likes",
  },
  {
    feature: "Earn credits by giving likes",
    free: true,
    growth: true,
    pro: true,
  },
  {
    feature: "Request engagement with credits",
    free: true,
    growth: true,
    pro: true,
  },
  {
    feature: "Monthly price",
    free: "€0",
    growth: "€19.99",
    pro: "€49.99",
  },
];
