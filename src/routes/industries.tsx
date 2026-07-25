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
      { title: "Industries We Serve | Brandly" },
      {
        name: "description",
        content:
          "Restaurants, hospitality, healthcare, real estate, ecommerce, education, and more — Brandly serves 12+ industries.",
      },
      { property: "og:title", content: "Industries — Brandly" },
      {
        property: "og:description",
        content: "12+ industries served with tailored digital strategies.",
      },
      { property: "og:url", content: "/industries" },
    ],
    links: [{ rel: "canonical", href: "/industries" }],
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
