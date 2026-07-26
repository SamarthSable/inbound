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

      // Open Graph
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
        content: "https://inboundtech.in",
      },
      {
        property: "og:image",
        content: "https://inboundtech.in/og-image.png",
      },

      // Twitter
      {
        name: "twitter:title",
        content:
          "Inbound Tech | Digital Marketing, Web Development & AI Solutions",
      },
      {
        name: "twitter:description",
        content:
          "Grow your business with SEO, Google Ads, Website Development and AI Automation.",
      },
      {
        name: "twitter:image",
        content: "https://inboundtech.in/og-image.png",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: "https://inboundtech.in",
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