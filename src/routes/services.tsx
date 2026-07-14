import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, Section } from "@/components/site/PageShell";
import { ServiceCard, CTA } from "@/components/site/Shared";
import {
  Search, Target, Facebook, Globe, Palette, Camera, Video, FileText,
  Bot, MessageCircle, Mail, TrendingUp, ShoppingBag, LayoutTemplate,
} from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — SEO, Ads, Web, Branding & AI | Brandly" },
      { name: "description", content: "End-to-end digital services: SEO, Google Ads, Meta Ads, web development, branding, video, AI automation and more." },
      { property: "og:title", content: "Brandly Services" },
      { property: "og:description", content: "End-to-end digital solutions to grow your business." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const services = [
  { icon: Search, title: "Search Engine Optimization", desc: "Long-term, compounding organic growth built on technical excellence and killer content." },
  { icon: Target, title: "Google Ads (PPC)", desc: "High-intent traffic that converts. We manage $2M+ in ad spend monthly with 5.2x average ROAS." },
  { icon: Facebook, title: "Meta Ads", desc: "Facebook & Instagram advertising that scales without burning your budget." },
  { icon: TrendingUp, title: "Digital Marketing Strategy", desc: "Full-funnel roadmaps aligned to your revenue goals — not vanity metrics." },
  { icon: Globe, title: "Website Development", desc: "Custom, high-performance websites built to convert. Next-gen tech, timeless design." },
  { icon: LayoutTemplate, title: "Landing Pages", desc: "Purpose-built landing pages that turn ad clicks into customers." },
  { icon: ShoppingBag, title: "Ecommerce Development", desc: "Shopify, WooCommerce, and headless stores designed to sell." },
  { icon: Palette, title: "Branding & Identity", desc: "Strategic brand systems that stand out and stick." },
  { icon: Camera, title: "Photography", desc: "Product, lifestyle, and campaign photography that elevates your brand." },
  { icon: Video, title: "Videography", desc: "Cinematic brand films, ads, and social content that stops the scroll." },
  { icon: FileText, title: "Content Marketing", desc: "SEO-driven content strategy: blogs, guides, and thought leadership." },
  { icon: Bot, title: "AI Automation", desc: "Custom AI agents and workflows that save 20+ hours per week." },
  { icon: MessageCircle, title: "WhatsApp Marketing", desc: "Automated flows that turn conversations into revenue." },
  { icon: Mail, title: "Email Marketing", desc: "Lifecycle campaigns and nurture sequences that drive real ROI." },
];

function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Our services"
        title={<>Everything you need to <span className="text-gradient-brand">grow</span></>}
        subtitle="End-to-end digital marketing solutions built to scale your business online."
        breadcrumb="Home / Services"
      />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => <ServiceCard key={s.title} {...s} index={i} />)}
        </div>
      </Section>
      <CTA title="Need a custom solution?" subtitle="Let's discuss how we can help your business grow." buttonLabel="Discover Your Project" />
    </PageShell>
  );
}
