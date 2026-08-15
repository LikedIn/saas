import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { HeaderSection } from "../shared/header-section";

const pricingFaqData = [
  {
    id: "item-1",
    question: "How does the engagement exchange work?",
    answer:
      "You support other members by giving likes, earn credits for that engagement, and use your credits to request engagement on your own posts.",
  },
  {
    id: "item-2",
    question: "How much do the paid plans cost?",
    answer:
      "Growth is €19.99 per month with a cap of 1,000 likes received. Pro is €49.99 per month with a cap of 5,000 likes received.",
  },
  {
    id: "item-3",
    question: "Does signing in automate activity on LinkedIn?",
    answer:
      "No. LinkedIn is used only for official OpenID Connect sign-in. LikedIn does not scrape LinkedIn, take over sessions, or automatically like posts through unofficial APIs.",
  },
  {
    id: "item-4",
    question: "How is payment handled?",
    answer:
      "Paid subscriptions are billed monthly through Stripe Checkout. You can manage an active subscription from the billing page.",
  },
  {
    id: "item-5",
    question: "Can I use LikedIn for free?",
    answer:
      "Yes. The free plan includes access to the community exchange with a standard monthly engagement cap.",
  },
];

export function PricingFaq() {
  return (
    <section className="container max-w-4xl py-2">
      <HeaderSection
        label="FAQ"
        title="Frequently Asked Questions"
        subtitle="Answers about engagement, subscriptions, and LinkedIn sign-in."
      />

      <Accordion type="single" collapsible className="my-12 w-full">
        {pricingFaqData.map((faqItem) => (
          <AccordionItem key={faqItem.id} value={faqItem.id}>
            <AccordionTrigger>{faqItem.question}</AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground sm:text-[15px]">
              {faqItem.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
