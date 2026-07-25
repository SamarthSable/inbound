import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageShell, Section } from "@/components/site/PageShell";
import { CheckCircle2, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      {
        title: "Thank You | Inbound Tech",
      },
      {
        name: "description",
        content:
          "Thank you for contacting Inbound Tech. We've received your inquiry and will get back to you shortly.",
      },
      {
        name: "robots",
        content: "noindex, nofollow",
      },
      {
        property: "og:title",
        content: "Thank You | Inbound Tech",
      },
      {
        property: "og:description",
        content:
          "Your message has been received. Our team will contact you soon.",
      },
      {
        property: "og:url",
        content: "/thank-you",
      },
    ],
    links: [{ rel: "canonical", href: "/thank-you" }],
  }),

  component: ThankYouPage,
});

function ThankYouPage() {
  return (
    <PageShell>
      <Section className="pt-40 pb-24 text-center max-w-2xl">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 180 }}
          className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-brand shadow-glow"
        >
          <CheckCircle2 className="h-12 w-12 text-white" />
        </motion.div>

        <h1 className="text-5xl font-bold text-gradient mb-6">
          Thank You!
        </h1>

        <p className="text-lg text-muted-foreground leading-8">
          We've successfully received your inquiry.
        </p>

        <p className="mt-4 text-muted-foreground leading-8">
          Our team will review your requirements and get back to you within
          <strong className="text-foreground"> 24 business hours</strong>.
        </p>

        <div className="mt-10 rounded-3xl glass p-6 text-left">
          <h2 className="text-lg font-semibold mb-4">
            What happens next?
          </h2>

          <ul className="space-y-3 text-muted-foreground">
            <li>✓ We review your requirements.</li>
            <li>✓ A team member contacts you.</li>
            <li>✓ We schedule a free consultation.</li>
            <li>✓ You'll receive a tailored proposal.</li>
          </ul>
        </div>

        <Link
          to="/"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-brand px-8 py-3 font-medium text-white shadow-glow hover:scale-105 transition-transform"
        >
          Back to Home
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Section>
    </PageShell>
  );
}