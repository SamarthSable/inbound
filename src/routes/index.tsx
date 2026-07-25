import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Hero } from "@/components/site/Hero";
import { Home } from "@/components/site/HomeSections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Inbound Tech | Digital Marketing, Web Development & AI Solutions",
      },
      {
        name: "description",
        content:
          "Inbound Tech helps startups and growing businesses increase leads, boost online visibility, and scale through SEO, Google Ads, Meta Ads, web development, branding, AI automation, and digital marketing.",
      },
      {
        property: "og:title",
        content:
          "Inbound Tech | Digital Marketing, Web Development & AI Solutions",
      },
      {
        property: "og:description",
        content:
          "Grow your business with performance-driven digital marketing, modern websites, branding, and AI-powered solutions from Inbound Tech.",
      },
      {
        property: "og:url",
        content: "/",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "/",
      },
    ],
  }),

  component: IndexPage,
});

function IndexPage() {
  return (
    <PageShell>
      <Hero />
      <Home />
    </PageShell>
  );
}
