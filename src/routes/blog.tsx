import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageShell, PageHero, Section } from "@/components/site/PageShell";
import { CTA } from "@/components/site/Shared";
import {
  Calendar,
  Clock,
  Search,
  ArrowRight,
  User,
} from "lucide-react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      {
        title: "Inbound Tech Blog | Digital Marketing, Web Development & AI Insights",
      },
      {
        name: "description",
        content:
          "Explore expert insights on SEO, Google Ads, Meta Ads, web development, branding, AI automation, and digital marketing from Inbound Tech.",
      },
      {
        property: "og:title",
        content: "Inbound Tech Blog",
      },
      {
        property: "og:description",
        content:
          "Practical guides, tutorials, and growth strategies for businesses looking to scale online.",
      },
      {
        property: "og:url",
        content: "/blog",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "/blog",
      },
    ],
  }),

  component: BlogPage,
});

/* ---------------------------------------------
   Blog Categories
---------------------------------------------- */

const categories = [
  "All",
  "SEO",
  "Google Ads",
  "Meta Ads",
  "Web Development",
  "Branding",
  "AI",
  "Content Marketing",
];

/* ---------------------------------------------
   Featured Blog
---------------------------------------------- */

const featuredPost = {
  slug: "ultimate-digital-growth-guide",

  title:
    "The Ultimate Guide to Growing Your Business Online in 2026",

  description:
    "Discover how SEO, paid advertising, branding, content marketing, and AI automation work together to help businesses attract customers and scale sustainably.",

  author: "Inbound Tech Team",

  date: "Jan 10, 2026",

  read: "12 min read",

  category: "Featured",

  gradient: "from-violet-600 via-fuchsia-500 to-orange-500",
};

/* ---------------------------------------------
   Latest Articles
---------------------------------------------- */

const posts = [
  {
    slug: "complete-seo-guide",

    title: "The Complete SEO Guide for Small Businesses",

    description:
      "Learn practical SEO strategies to improve rankings, increase visibility, and drive qualified organic traffic.",

    author: "Inbound Tech Team",

    date: "Jan 05, 2026",

    read: "8 min read",

    cat: "SEO",

    gradient: "from-indigo-600 to-violet-600",
  },

  {
    slug: "google-ads-guide",

    title: "Google Ads Best Practices for Better ROI",

    description:
      "Optimize your campaigns, improve Quality Score, and generate more leads without increasing your budget.",

    author: "Inbound Tech Team",

    date: "Jan 02, 2026",

    read: "7 min read",

    cat: "Google Ads",

    gradient: "from-orange-500 to-red-500",
  },

  {
    slug: "meta-ads",

    title: "Meta Ads Strategies That Deliver Results",

    description:
      "Reach the right audience with high-performing Facebook and Instagram advertising campaigns.",

    author: "Inbound Tech Team",

    date: "Dec 28, 2025",

    read: "6 min read",

    cat: "Meta Ads",

    gradient: "from-pink-500 to-purple-500",
  },

  {
    slug: "modern-websites",

    title: "Why Every Business Needs a Modern Website",

    description:
      "Discover the key elements that improve user experience, conversions, and online credibility.",

    author: "Inbound Tech Team",

    date: "Dec 22, 2025",

    read: "9 min read",

    cat: "Web Development",

    gradient: "from-cyan-500 to-blue-600",
  },

  {
    slug: "branding-guide",

    title: "Building a Brand Customers Remember",

    description:
      "Learn how branding creates trust, recognition, and long-term customer loyalty.",

    author: "Inbound Tech Team",

    date: "Dec 18, 2025",

    read: "8 min read",

    cat: "Branding",

    gradient: "from-amber-500 to-orange-600",
  },

  {
    slug: "ai-automation",

    title: "AI Automation Every Business Should Know",

    description:
      "Explore practical AI workflows that save time, improve productivity, and enhance customer experiences.",

    author: "Inbound Tech Team",

    date: "Dec 12, 2025",

    read: "10 min read",

    cat: "AI",

    gradient: "from-emerald-500 to-teal-600",
  },
];

function BlogPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Our Blog"
        title={
          <>
            Insights that help you{" "}
            <span className="text-gradient-brand">
              grow smarter
            </span>
          </>
        }
        subtitle="Explore practical guides, industry trends, and actionable strategies covering SEO, digital marketing, web development, branding, and AI."
        breadcrumb="Home / Blog"
      />

      {/* ================= FEATURED ARTICLE ================= */}

      <Section>
        <div className="rounded-3xl glass overflow-hidden lg:grid lg:grid-cols-2">
          <div
            className={`min-h-[320px] bg-gradient-to-br ${featuredPost.gradient} flex items-end p-8`}
          >
            <div>
              <span className="rounded-full glass-strong px-4 py-2 text-xs font-semibold uppercase tracking-wider">
                Featured Article
              </span>
            </div>
          </div>

          <div className="p-8 lg:p-10 flex flex-col justify-center">
            <span className="text-sm font-medium text-brand-orange mb-3">
              {featuredPost.category}
            </span>

            <h2 className="text-3xl font-bold leading-tight mb-5">
              {featuredPost.title}
            </h2>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              {featuredPost.description}
            </p>

            <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground mb-8">
              <span className="inline-flex items-center gap-2">
                <User className="h-4 w-4" />
                {featuredPost.author}
              </span>

              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {featuredPost.date}
              </span>

              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {featuredPost.read}
              </span>
            </div>

            <Link
              to="/blog/$slug"
              params={{ slug: featuredPost.slug }}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 text-white font-medium hover:scale-105 transition-transform w-fit"
            >
              Read Article
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>

      {/* ================= SEARCH + FILTER ================= */}

      <Section className="pt-0">
        <div className="flex flex-col gap-6">

          {/* Search */}

          <div className="relative max-w-xl">
            <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />

            <input
              type="text"
              placeholder="Search articles..."
              className="w-full rounded-full border border-white/10 bg-white/5 py-4 pl-14 pr-5 outline-none backdrop-blur-md transition focus:border-brand-purple"
            />
          </div>

          {/* Categories */}

          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                className={`rounded-full px-5 py-2.5 text-sm transition
                ${
                  category === "All"
                    ? "bg-gradient-brand text-white shadow-glow"
                    : "glass hover:bg-white/10"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </Section>

      {/* ================= LATEST ARTICLES ================= */}

      <Section className="pt-0">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="group rounded-3xl glass overflow-hidden hover:-translate-y-2 transition-all duration-300"
            >
              <Link
                to="/blog/$slug"
                params={{ slug: post.slug }}
              >
                <div
                  className={`aspect-[16/10] bg-gradient-to-br ${post.gradient} relative`}
                >
                  <div className="absolute top-4 left-4 rounded-full glass-strong px-3 py-1 text-xs font-medium">
                    {post.cat}
                  </div>
                </div>

                <div className="p-6">
                              <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <span className="inline-flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {post.author}
                    </span>

                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {post.date}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold mb-3 group-hover:text-brand-orange transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    {post.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {post.read}
                    </span>

                    <span className="inline-flex items-center gap-2 text-sm font-medium text-brand-orange group-hover:gap-3 transition-all">
                      Read More
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </Section>

      {/* ================= NEWSLETTER ================= */}

      <Section>
        <div className="rounded-3xl glass p-10 lg:p-16 text-center">
          <span className="inline-flex rounded-full glass-strong px-4 py-2 text-xs uppercase tracking-wider mb-6">
            Stay Updated
          </span>

          <h2 className="text-4xl font-bold mb-4">
            Get the latest{" "}
            <span className="text-gradient-brand">
              marketing insights
            </span>
          </h2>

          <p className="max-w-2xl mx-auto text-muted-foreground mb-10">
            Subscribe to receive practical tips, industry trends, SEO updates,
            AI insights, and digital marketing strategies delivered directly to
            your inbox.
          </p>

          <form className="mx-auto flex max-w-2xl flex-col gap-4 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 rounded-full border border-white/10 bg-white/5 px-6 py-4 outline-none backdrop-blur-md focus:border-brand-purple"
            />

            <button
              type="submit"
              className="rounded-full bg-gradient-brand px-8 py-4 font-semibold text-white transition hover:scale-105"
            >
              Subscribe
            </button>
          </form>

          <p className="mt-4 text-xs text-muted-foreground">
            No spam. Just valuable insights and updates from Inbound Tech.
          </p>
        </div>
      </Section>

      {/* ================= CTA ================= */}

      <CTA
        title="Need help growing your business?"
        subtitle="Whether you're launching a new brand, building a website, or scaling with digital marketing and AI, we're here to help."
        buttonLabel="Book a Free Consultation"
      />
    </PageShell>
  );
}