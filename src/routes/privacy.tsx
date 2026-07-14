import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, Section } from "@/components/site/PageShell";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Brandly" },
      { name: "description", content: "Brandly's privacy policy." },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: () => (
    <PageShell>
      <PageHero eyebrow="Legal" title={<>Privacy <span className="text-gradient-brand">Policy</span></>} breadcrumb="Home / Privacy" />
      <Section className="max-w-3xl prose prose-invert space-y-6 text-muted-foreground">
        <p>Last updated: {new Date().getFullYear()}</p>
        <p>Brandly ("we", "us") respects your privacy. This policy describes how we collect, use, and protect the information you provide when using our website and services.</p>
        <h2 className="text-2xl font-bold text-foreground">Information We Collect</h2>
        <p>We collect the information you provide directly, such as your name, email address, phone number and project details when you contact us.</p>
        <h2 className="text-2xl font-bold text-foreground">How We Use Information</h2>
        <p>We use your information to respond to inquiries, deliver services, improve our website, and send occasional updates.</p>
        <h2 className="text-2xl font-bold text-foreground">Contact</h2>
        <p>Questions? Email hello@brandly.co.</p>
      </Section>
    </PageShell>
  ),
});
