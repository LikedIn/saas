import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy – LikedIn",
  description: "How LikedIn collects, uses, and protects personal information.",
};

export default function PrivacyPage() {
  return (
    <article className="container max-w-3xl py-16">
      <h1 className="font-heading text-4xl font-bold">Privacy Policy</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Effective August 15, 2026
      </p>

      <div className="prose prose-neutral mt-10 max-w-none dark:prose-invert">
        <p>
          This policy explains what information LikedIn processes, why we use
          it, and the choices available to you.
        </p>

        <h2>1. Information we collect</h2>
        <ul>
          <li>
            <strong>Account information:</strong> your name, email address,
            profile image, and identifiers returned by the sign-in provider you
            choose.
          </li>
          <li>
            <strong>Authentication information:</strong> OAuth or OpenID Connect
            tokens needed to maintain secure sign-in. LinkedIn-issued tokens
            are used for authentication only, not automated activity.
          </li>
          <li>
            <strong>Service activity:</strong> engagement requests, eligible
            likes, credit balances, plan caps, and related timestamps.
          </li>
          <li>
            <strong>Billing information:</strong> Stripe customer, subscription,
            and price identifiers and subscription status. Stripe handles
            payment card details; LikedIn does not store full card numbers.
          </li>
          <li>
            <strong>Technical information:</strong> device, browser, IP address,
            logs, cookies, and basic analytics used to operate and secure the
            service.
          </li>
        </ul>

        <h2>2. How we use information</h2>
        <p>
          We use information to authenticate users, operate the engagement
          exchange, calculate credits and caps, process subscriptions, prevent
          fraud and abuse, provide support, understand service performance, and
          comply with legal obligations. We do not use LinkedIn sign-in tokens
          to scrape LinkedIn or automatically like posts.
        </p>

        <h2>3. When we share information</h2>
        <p>
          We share only what is needed with service providers that help run
          LikedIn, including your selected authentication provider, Stripe for
          billing, hosting and database providers, email delivery providers, and
          analytics services. We may also disclose information when required by
          law, to protect users or the service, or as part of a business
          transaction subject to appropriate safeguards. We do not sell personal
          information.
        </p>

        <h2>4. Retention and security</h2>
        <p>
          We retain information while your account is active and as needed for
          billing, security, dispute resolution, and legal obligations. We use
          reasonable technical and organizational measures to protect
          information, but no online service can guarantee absolute security.
        </p>

        <h2>5. Your choices and rights</h2>
        <p>
          You can manage your subscription through the billing portal and can
          ask to access, correct, export, or delete personal information,
          subject to legal exceptions. You may also withdraw consent where
          consent is the basis for processing or object to certain processing.
          Contact us to make a request.
        </p>

        <h2>6. Cookies and third-party services</h2>
        <p>
          LikedIn uses essential cookies for authentication, security, and
          preferences, plus limited analytics where enabled. LinkedIn, Stripe,
          and other third parties process information under their own privacy
          policies when you use their services.
        </p>

        <h2>7. International processing and children</h2>
        <p>
          Information may be processed in countries other than your own with
          safeguards required by applicable law. LikedIn is not directed to
          children under 16, and we do not knowingly collect their personal
          information.
        </p>

        <h2>8. Changes and contact</h2>
        <p>
          We will post changes here and update the effective date. Privacy
          questions and rights requests can be sent to{" "}
          <a href="mailto:support@likedin.shop">support@likedin.shop</a>. See
          also our <Link href="/terms">Terms of Service</Link>.
        </p>
      </div>
    </article>
  );
}
