import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service – LikedIn",
  description: "Terms for using the LikedIn engagement exchange.",
};

export default function TermsPage() {
  return (
    <article className="container max-w-3xl py-16">
      <h1 className="font-heading text-4xl font-bold">Terms of Service</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Effective August 15, 2026
      </p>

      <div className="prose prose-neutral mt-10 max-w-none dark:prose-invert">
        <p>
          These terms govern your use of LikedIn. By creating an account or
          using the service, you agree to them.
        </p>

        <h2>1. The service</h2>
        <p>
          LikedIn is a community engagement exchange. Members can support other
          members with likes, earn credits for eligible engagement, and use
          credits to request engagement on their own posts. Paid plans increase
          monthly engagement caps; they do not guarantee a particular business
          result or level of engagement.
        </p>
        <p>
          LikedIn uses LinkedIn&apos;s official OpenID Connect flow only to sign
          users in. We do not provide unofficial scraping, session
          impersonation, or automated liking. LikedIn is not affiliated with or
          endorsed by LinkedIn Corporation.
        </p>

        <h2>2. Accounts</h2>
        <p>
          You must provide accurate account information, keep access to your
          sign-in method secure, and promptly tell us about unauthorized use.
          You are responsible for activity performed through your account.
        </p>

        <h2>3. Acceptable use</h2>
        <p>You may not use LikedIn to:</p>
        <ul>
          <li>break applicable law or another platform&apos;s rules;</li>
          <li>use bots, scraping, stolen sessions, or deceptive automation;</li>
          <li>
            manipulate credits, create fraudulent activity, or evade caps;
          </li>
          <li>
            harass others or promote unlawful, deceptive, or harmful content;
          </li>
          <li>interfere with the security or operation of the service.</li>
        </ul>
        <p>
          We may remove activity, restrict features, or suspend accounts to
          protect members and the service.
        </p>

        <h2>4. Credits and engagement caps</h2>
        <p>
          Credits are a limited license to use features within LikedIn. They
          have no cash value, cannot be transferred outside the service, and may
          be adjusted when activity is reversed, fraudulent, or ineligible. Plan
          caps reset according to the billing cycle shown in your account.
        </p>

        <h2>5. Paid subscriptions</h2>
        <p>
          Growth costs €19.99 per month and includes a monthly cap of 1,000
          likes received. Pro costs €49.99 per month and includes a monthly cap
          of 5,000 likes received. Stripe processes payments. Subscriptions
          renew monthly until canceled through the billing portal. Cancellation
          stops the next renewal; access continues through the paid period.
          Taxes and refunds are handled as shown at checkout and as required by
          applicable law.
        </p>

        <h2>6. Availability and changes</h2>
        <p>
          We may change or discontinue features to maintain, secure, or improve
          LikedIn. We do not promise uninterrupted or error-free availability.
          Material changes to these terms will be posted here with a new
          effective date.
        </p>

        <h2>7. Disclaimers and liability</h2>
        <p>
          The service is provided on an “as is” and “as available” basis to the
          extent permitted by law. We are not responsible for changes made by
          LinkedIn, Stripe, or other third-party services, or for outcomes from
          member content and interactions. Nothing in these terms excludes
          rights or liability that cannot legally be excluded.
        </p>

        <h2>8. Contact</h2>
        <p>
          Questions about these terms can be sent to{" "}
          <a href="mailto:support@likedin.shop">support@likedin.shop</a>. See
          also our <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </div>
    </article>
  );
}
