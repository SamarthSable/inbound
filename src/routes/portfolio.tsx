import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { PageShell, PageHero, Section } from "@/components/site/PageShell";
import { CTA } from "@/components/site/Shared";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Featured Work | Brandly" },
      { name: "description", content: "Selected work from Brandly across branding, web design, marketing, and ecommerce." },
      { property: "og:title", content: "Brandly Portfolio" },
      { property: "og:description", content: "Selected work: 250+ projects across brands, campaigns, and websites." },
      { property: "og:url", content: "/portfolio" },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: PortfolioPage,
});

const categories = ["All", "Web Design", "Branding", "Marketing", "Ecommerce", "Photography"] as const;

const projects = [
  { title: "Lumen Skincare", cat: "Branding", tags: ["Brand", "Web"], gradient: "from-pink-500 to-purple-600" },
  { title: "Northgate Realty", cat: "Web Design", tags: ["Web", "SEO"], gradient: "from-indigo-500 to-purple-700" },
  { title: "Kairo Foods DTC", cat: "Ecommerce", tags: ["Shopify", "Ads"], gradient: "from-orange-500 to-red-600" },
  { title: "Zerith Studio", cat: "Branding", tags: ["Brand"], gradient: "from-amber-500 to-orange-600" },
  { title: "Maison Vert Campaign", cat: "Marketing", tags: ["Ads", "Video"], gradient: "from-emerald-500 to-teal-600" },
  { title: "Trailhead Fitness", cat: "Web Design", tags: ["Web", "Brand"], gradient: "from-purple-600 to-pink-500" },
  { title: "Aurum Jewelry", cat: "Photography", tags: ["Photo"], gradient: "from-yellow-500 to-orange-600" },
  { title: "Pixel Forge SaaS", cat: "Marketing", tags: ["SEO", "Content"], gradient: "from-blue-600 to-purple-600" },
  { title: "Meridian Hotels", cat: "Web Design", tags: ["Web"], gradient: "from-fuchsia-500 to-purple-700" },
];

function PortfolioPage() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.cat === active);

  return (
    <PageShell>
      <PageHero
        eyebrow="Our work"
        title={<>Selected <span className="text-gradient-brand">projects</span></>}
        subtitle="A glimpse of what we've created for ambitious brands worldwide."
        breadcrumb="Home / Portfolio"
      />
      <Section>
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                active === c ? "bg-gradient-brand text-white shadow-glow" : "glass hover:bg-white/10"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <motion.div
              key={p.title}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-3xl glass hover:-translate-y-1 transition-transform"
            >
              <div className={`aspect-[4/5] bg-gradient-to-br ${p.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full glass-strong opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
              <div className="p-5">
                <div className="text-xs uppercase tracking-wider text-brand-orange mb-1">{p.cat}</div>
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <div className="mt-3 flex gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full glass px-3 py-1 text-xs">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>
      <CTA title="Have a project in mind?" buttonLabel="Start Your Project" />
    </PageShell>
  );
}
