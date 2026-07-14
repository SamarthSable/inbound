import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageShell, PageHero, Section } from "@/components/site/PageShell";
import { CTA } from "@/components/site/Shared";
import { Calendar, Clock } from "lucide-react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Marketing Insights & Guides | Brandly" },
      { name: "description", content: "Insights, guides, and strategies from Brandly on SEO, paid ads, branding, and AI." },
      { property: "og:title", content: "Brandly Blog" },
      { property: "og:description", content: "Insights and strategies to grow your business online." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

const posts = [
  { slug: "10-digital-marketing-strategies-2026", title: "10 Digital Marketing Strategies That Actually Work in 2026", date: "Dec 22, 2026", read: "8 min", cat: "Strategy", gradient: "from-purple-600 to-pink-500" },
  { slug: "grow-instagram-organically", title: "How to Grow Your Instagram Followers Organically", date: "Dec 15, 2026", read: "6 min", cat: "Social", gradient: "from-pink-500 to-orange-500" },
  { slug: "seo-checklist-2026", title: "The Complete SEO Checklist: Rank Higher in 2026", date: "Dec 08, 2026", read: "12 min", cat: "SEO", gradient: "from-indigo-600 to-purple-600" },
  { slug: "google-ads-roas", title: "5 Google Ads Tricks That 3x'd Our Clients' ROAS", date: "Dec 01, 2026", read: "7 min", cat: "Paid Ads", gradient: "from-orange-500 to-red-500" },
  { slug: "ai-workflows-agencies", title: "AI Workflows Every Agency Should Steal", date: "Nov 24, 2026", read: "9 min", cat: "AI", gradient: "from-emerald-500 to-teal-500" },
  { slug: "branding-that-converts", title: "Branding That Actually Converts: A Deep Dive", date: "Nov 17, 2026", read: "10 min", cat: "Branding", gradient: "from-amber-500 to-orange-600" },
];

function BlogPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Blog"
        title={<>Insights & <span className="text-gradient-brand">strategies</span></>}
        subtitle="Practical guides, deep dives, and real-world tactics from our team."
        breadcrumb="Home / Blog"
      />
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group rounded-3xl glass overflow-hidden hover:-translate-y-1 transition-transform"
            >
              <Link to="/blog/$slug" params={{ slug: p.slug }}>
                <div className={`aspect-[16/10] bg-gradient-to-br ${p.gradient} relative`}>
                  <div className="absolute top-4 left-4 rounded-full glass-strong px-3 py-1 text-xs font-medium">
                    {p.cat}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" /> {p.date}</span>
                    <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {p.read}</span>
                  </div>
                  <h3 className="text-lg font-semibold group-hover:text-gradient-brand transition-colors">
                    {p.title}
                  </h3>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </Section>
      <CTA />
    </PageShell>
  );
}
