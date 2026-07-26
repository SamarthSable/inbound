import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, Section } from "@/components/site/PageShell";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Inbound Tech" },
      {
        name: "description",
        content:
          "Read Inbound Tech's Privacy Policy to understand how we collect, use, and protect your personal information.",
      },
      {
        property: "og:title",
        content: "Privacy Policy | Inbound Tech",
      },
      {
        property: "og:description",
        content:
          "Learn how Inbound Tech handles your personal information and protects your privacy.",
      },
      {
        property: "og:url",
        content: "/privacy",
      },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),

  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Legal"
        title={
          <>
            Privacy <span className="text-gradient-brand">Policy</span>
          </>
        }
        subtitle="Your privacy matters to us. Learn how we collect, use, and safeguard your information."
        breadcrumb="Home / Privacy Policy"
      />

      <Section className="max-w-4xl space-y-8 text-muted-foreground leading-8">
        <p>
          <strong>Last Updated:</strong> July {new Date().getFullYear()}
        </p>

        <p>
          At <strong>Inbound Tech</strong>, we value your privacy and are
          committed to protecting your personal information. This Privacy Policy
          explains how we collect, use, disclose, and protect the information
          you provide while using our website and services.
        </p>

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-3">
            1. Information We Collect
          </h2>

          <p>
            We may collect information that you voluntarily provide, including:
          </p>

          <ul className="list-disc pl-6 mt-3 space-y-2">
            <li>Name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Company information</li>
            <li>Project requirements</li>
            <li>Any information submitted through our contact forms</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-3">
            2. How We Use Your Information
          </h2>

          <p>We use your information to:</p>

          <ul className="list-disc pl-6 mt-3 space-y-2">
            <li>Respond to your inquiries</li>
            <li>Provide digital marketing and technology services</li>
            <li>Prepare project proposals and quotations</li>
            <li>Improve our website and services</li>
            <li>Send important updates related to our services</li>
            <li>Maintain website security</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-3">
            3. Cookies
          </h2>

          <p>
            Our website may use cookies and similar technologies to improve user
            experience, analyze website traffic, and enhance website
            functionality. You can disable cookies through your browser
            settings.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-3">
            4. Third-Party Services
          </h2>

          <p>
            We may use trusted third-party services such as Google Analytics,
            Meta Pixel, email providers, payment gateways, and CRM tools to
            operate our business. These providers process data according to
            their own privacy policies.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-3">
            5. Data Security
          </h2>

          <p>
            We implement appropriate technical and organizational measures to
            protect your personal information against unauthorized access,
            disclosure, or misuse.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-3">
            6. Your Rights
          </h2>

          <p>
            You may request access to, correction of, or deletion of your
            personal information by contacting us. We will respond to such
            requests within a reasonable timeframe, subject to applicable laws.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-3">
            7. Changes to This Policy
          </h2>

          <p>
            We may update this Privacy Policy from time to time. Changes become
            effective immediately upon publication on this page.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-3">
            8. Contact Us
          </h2>

          <p>
            If you have any questions regarding this Privacy Policy, please
            contact us through our Contact page or email us at:
          </p>

          <p className="mt-3">
            <strong>Email:</strong> contact@inboundtech.in
            <br />
            <strong>Website:</strong> www.inboundtech.in
          </p>
        </div>
      </Section>
    </PageShell>
  );
}