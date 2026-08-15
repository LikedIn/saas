"use client";

import { useTransition } from "react";
import { generateUserStripe } from "@/actions/generate-user-stripe";
import { SubscriptionPlan, UserSubscriptionPlan } from "@/types";

import { Button } from "@/components/ui/button";
import { Icons } from "@/components/shared/icons";

interface BillingFormButtonProps {
  offer: SubscriptionPlan;
  subscriptionPlan: UserSubscriptionPlan;
}

export function BillingFormButton({
  offer,
  subscriptionPlan,
}: BillingFormButtonProps) {
  let [isPending, startTransition] = useTransition();
  const priceId = offer.stripeIds.monthly;
  const generateUserStripeSession = generateUserStripe.bind(null, priceId);

  const stripeSessionAction = () =>
    startTransition(async () => await generateUserStripeSession());

  const userOffer =
    Boolean(priceId) && subscriptionPlan.stripePriceId === priceId;
  const checkoutUnavailable = !subscriptionPlan.isPaid && !priceId;

  return (
    <Button
      variant={userOffer ? "default" : "outline"}
      rounded="full"
      className="w-full"
      disabled={isPending || checkoutUnavailable}
      onClick={stripeSessionAction}
    >
      {isPending ? (
        <>
          <Icons.spinner className="mr-2 size-4 animate-spin" /> Loading...
        </>
      ) : (
        <>
          {subscriptionPlan.isPaid || userOffer
            ? "Manage subscription"
            : checkoutUnavailable
              ? "Checkout unavailable"
              : `Choose ${offer.title}`}
        </>
      )}
    </Button>
  );
}
