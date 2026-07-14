import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, Section } from "@/components/site/PageShell";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service | Brandly" },
      { name: "description", content: "Terms of service for using Brandly's website and services." },
      { property: "og:url", content: "/terms" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: () => (
    <PageShell>
      <PageHero eyebrow="Legal" title={<>Terms of <span className="text-gradient-brand">Service</span></>} breadcrumb="Home / Terms" />
      <Section className="max-w-3xl prose prose-invert space-y-6 text-muted-foreground">
        <p>Last updated: {new Date().getFullYear()}</p>
        <p>These terms govern your use of Brandly's website and services. By using our services, you agree to these terms.</p>
        <h2 className="text-2xl font-bold text-foreground">Services</h2>
        <p>Brandly provides digital marketing, branding, web development and related creative services under separate written agreements with each client.</p>
        <h2 className="text-2xl font-bold text-foreground">Intellectual Property</h2>
        <p>All deliverables produced under a client engagement transfer to the client on final payment.</p>
        <h2 className="text-2xl font-bold text-foreground">Liability</h2>
        <p>Our total liability is limited to fees paid in the preceding 12 months.</p>
      </Section>
    </PageShell>
  ),
});
