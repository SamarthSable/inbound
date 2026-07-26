import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageShell, PageHero, Section } from "@/components/site/PageShell";
import { CTA } from "@/components/site/Shared";
import {
  UtensilsCrossed,
  Hotel,
  Stethoscope,
  Building2,
  GraduationCap,
  Gem,
  Shirt,
  Car,
  Factory,
  Dumbbell,
  Store,
  Heart,
} from "lucide-react";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      {
        title: "Industries We Serve | Inbound Tech",
      },
      {
        name: "description",
        content:
          "Inbound Tech provides digital marketing, SEO, Google Ads, Meta Ads, Website Development, Branding, and AI Automation solutions for restaurants, healthcare, education, real estate, ecommerce, manufacturing, fitness, and more.",
      },

      // Open Graph
      {
        property: "og:title",
        content: "Industries We Serve | Inbound Tech",
      },
      {
        property: "og:description",
        content:
          "Helping businesses across multiple industries grow with tailored digital marketing and technology solutions.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:url",
        content: "https://inboundtech.in/industries",
      },
      {
        property: "og:image",
        content: "https://inboundtech.in/og-image.png",
      },

      // Twitter
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:title",
        content: "Industries We Serve | Inbound Tech",
      },
      {
        name: "twitter:description",
        content:
          "Discover how Inbound Tech helps businesses across different industries grow through digital marketing, web development, and AI automation.",
      },
      {
        name: "twitter:image",
        content: "https://inboundtech.in/og-image.png",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: "https://inboundtech.in/industries",
      },
    ],
  }),
  component: IndustriesPage,
});

const industries = [
  { icon: UtensilsCrossed, name: "Restaurants & F&B" },
  { icon: Hotel, name: "Hotels & Hospitality" },
  { icon: Stethoscope, name: "Healthcare & Doctors" },
  { icon: Building2, name: "Real Estate" },
  { icon: GraduationCap, name: "Education" },
  { icon: Gem, name: "Jewelry & Luxury" },
  { icon: Shirt, name: "Fashion & Apparel" },
  { icon: Car, name: "Automobile" },
  { icon: Factory, name: "Manufacturing" },
  { icon: Dumbbell, name: "Gyms & Fitness" },
  { icon: Store, name: "Local Businesses" },
  { icon: Heart, name: "Wellness & Beauty" },
];

function IndustriesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Industries"
        title={
          <>
            We speak your <span className="text-gradient-brand">industry</span>
          </>
        }
        subtitle="Deep vertical expertise across 12+ industries — from local businesses to global brands."
        breadcrumb="Home / Industries"
      />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="group rounded-3xl glass p-6 hover:bg-white/[0.06] transition-all hover:-translate-y-1"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-brand shadow-glow mb-4 group-hover:scale-110 transition-transform">
                <ind.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold">{ind.name}</h3>
            </motion.div>
          ))}
        </div>
      </Section>
      <CTA />
    </PageShell>
  );
}
