import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageShell, Section } from "@/components/site/PageShell";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title: "Thank You | Brandly" },
      { name: "description", content: "Thanks for reaching out to Brandly." },
      { name: "robots", content: "noindex" },
      { property: "og:url", content: "/thank-you" },
    ],
    links: [{ rel: "canonical", href: "/thank-you" }],
  }),
  component: () => (
    <PageShell>
      <Section className="pt-40 text-center max-w-2xl">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }} className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-brand shadow-glow">
          <CheckCircle2 className="h-12 w-12 text-white" />
        </motion.div>
        <h1 className="text-5xl font-bold text-gradient">You're in.</h1>
        <p className="mt-4 text-lg text-muted-foreground">Thanks for reaching out — our team will get back to you within 24 hours.</p>
        <Link to="/" className="mt-8 inline-flex rounded-full bg-gradient-brand px-8 py-3 font-medium text-white shadow-glow">Back to home</Link>
      </Section>
    </PageShell>
  ),
});
