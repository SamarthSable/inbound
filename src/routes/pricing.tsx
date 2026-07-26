import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { PageShell, PageHero, Section } from "@/components/site/PageShell";
import { CTA, SectionHeader } from "@/components/site/Shared";
import { Check } from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      {
        title: "Pricing | Inbound Tech",
      },
      {
        name: "description",
        content:
          "Explore flexible pricing plans for digital marketing, SEO, Google Ads, Meta Ads, Website Development, Branding, and AI Automation services from Inbound Tech.",
      },

      // Open Graph
      {
        property: "og:title",
        content: "Pricing | Inbound Tech",
      },
      {
        property: "og:description",
        content:
          "Flexible pricing plans tailored for startups, small businesses, and growing enterprises.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:url",
        content: "https://inboundtech.in/pricing",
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
        content: "Pricing | Inbound Tech",
      },
      {
        name: "twitter:description",
        content:
          "Explore affordable pricing plans for digital marketing, web development, branding, and AI solutions.",
      },
      {
        name: "twitter:image",
        content: "https://inboundtech.in/og-image.png",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: "https://inboundtech.in/pricing",
      },
    ],
  }),
  component: PricingPage,
});

const plans = [
  {
    name: "Starter",
    monthly: 999,
    yearly: 899,
    desc: "For small businesses",
    features: [
      "Social media management",
      "10 posts per month",
      "Basic reporting",
      "Monthly strategy call",
      "Email support",
    ],
    featured: false,
  },
  {
    name: "Growth",
    monthly: 1999,
    yearly: 1799,
    desc: "Best for growing businesses",
    features: [
      "Everything in Starter",
      "Meta + Google Ads",
      "Bi-weekly strategy calls",
      "Advanced reporting",
      "Priority support",
      "Landing pages",
    ],
    featured: true,
  },
  {
    name: "Premium",
    monthly: 3999,
    yearly: 3499,
    desc: "For established brands",
    features: [
      "Everything in Growth",
      "SEO + content strategy",
      "Dedicated account manager",
      "Custom automations",
      "Weekly reporting",
      "Video content",
    ],
    featured: false,
  },
  {
    name: "Enterprise",
    monthly: null,
    yearly: null,
    desc: "Custom for large brands",
    features: [
      "Everything in Premium",
      "Dedicated growth team",
      "Custom integrations",
      "24/7 support",
      "Executive reporting",
      "Priority everything",
    ],
    featured: false,
    custom: true,
  },
];

function PricingPage() {
  const [yearly, setYearly] = useState(false);
  return (
    <PageShell>
      <PageHero
        eyebrow="Pricing"
        title={
          <>
            Flexible plans for <span className="text-gradient-brand">every stage</span>
          </>
        }
        subtitle="Simple, transparent pricing. No hidden fees, no surprises."
        breadcrumb="Home / Pricing"
      />

      <Section>
        <div className="flex justify-center mb-10">
          <div className="glass rounded-full p-1 inline-flex">
            <button
              onClick={() => setYearly(false)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${!yearly ? "bg-gradient-brand text-white" : ""}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${yearly ? "bg-gradient-brand text-white" : ""}`}
            >
              Yearly <span className="text-xs opacity-75">(save 10%)</span>
            </button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className={`relative rounded-3xl p-8 flex flex-col ${p.featured ? "bg-gradient-brand shadow-glow" : "glass"}`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-white text-brand-purple px-4 py-1 text-xs font-bold">
                  MOST POPULAR
                </span>
              )}
              <h3 className={`text-xl font-semibold ${p.featured ? "text-white" : ""}`}>
                {p.name}
              </h3>
              <p
                className={`text-sm mt-1 ${p.featured ? "text-white/80" : "text-muted-foreground"}`}
              >
                {p.desc}
              </p>
              <div
                className={`mt-6 text-5xl font-bold ${p.featured ? "text-white" : "text-gradient-brand"}`}
              >
                {p.custom ? "Custom" : `$${yearly ? p.yearly : p.monthly}`}
                {!p.custom && <span className="text-sm font-normal opacity-70">/mo</span>}
              </div>
              <ul className="mt-6 space-y-3 flex-1">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className={`flex items-start gap-2 text-sm ${p.featured ? "text-white/90" : ""}`}
                  >
                    <Check
                      className={`h-4 w-4 mt-0.5 shrink-0 ${p.featured ? "text-white" : "text-brand-orange"}`}
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`mt-8 w-full rounded-full py-3 font-medium transition-all hover:scale-[1.02] ${p.featured ? "bg-white text-brand-purple" : "bg-gradient-brand text-white"}`}
              >
                {p.custom ? "Contact Sales" : "Get Started"}
              </button>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Compare"
          title={
            <>
              Feature <span className="text-gradient-brand">comparison</span>
            </>
          }
        />
        <div className="rounded-3xl glass overflow-hidden overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left p-4 font-medium">Feature</th>
                {plans.map((p) => (
                  <th key={p.name} className="p-4 font-semibold">
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                "Social Media",
                "Paid Ads",
                "SEO",
                "Content",
                "Automation",
                "Dedicated Manager",
                "24/7 Support",
              ].map((f, i) => (
                <tr key={f} className={i % 2 ? "bg-white/[0.02]" : ""}>
                  <td className="p-4 text-muted-foreground">{f}</td>
                  {plans.map((_, j) => (
                    <td key={j} className="p-4 text-center">
                      {j + (i > 3 ? 2 : 0) >= i ? (
                        <Check className="mx-auto h-4 w-4 text-brand-orange" />
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <CTA
        title="Need a custom plan?"
        subtitle="Let's build a package tailored to your business."
        buttonLabel="Contact Us"
      />
    </PageShell>
  );
}
