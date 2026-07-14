import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Hero } from "@/components/site/Hero";
import { Home } from "@/components/site/HomeSections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Brandly — Digital Marketing Agency for Ambitious Brands" },
      { name: "description", content: "Brandly is a full-service digital marketing agency helping businesses grow through SEO, paid ads, branding, web development, and AI automation." },
      { property: "og:title", content: "Brandly — Digital Marketing Agency for Ambitious Brands" },
      { property: "og:description", content: "Grow faster, market smarter, build stronger with Brandly." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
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
