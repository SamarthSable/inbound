import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site/PageShell";
import { CTA } from "@/components/site/Shared";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }) => ({
    meta: [
      {
        title: `${slugToTitle(params.slug)} | Inbound Tech Blog`,
      },
      {
        name: "description",
        content: `Read "${slugToTitle(
          params.slug
        )}" on the Inbound Tech blog. Learn about SEO, Digital Marketing, Website Development, AI Automation, and business growth strategies.`,
      },

      // Open Graph
      {
        property: "og:title",
        content: `${slugToTitle(params.slug)} | Inbound Tech Blog`,
      },
      {
        property: "og:description",
        content: `Read "${slugToTitle(
          params.slug
        )}" on the Inbound Tech blog. Learn about SEO, Digital Marketing, Website Development, AI Automation, and business growth strategies.`,
      },
      {
        property: "og:type",
        content: "article",
      },
      {
        property: "og:url",
        content: `https://inboundtech.in/blog/${params.slug}`,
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
        content: `${slugToTitle(params.slug)} | Inbound Tech Blog`,
      },
      {
        name: "twitter:description",
        content: `Read "${slugToTitle(
          params.slug
        )}" on the Inbound Tech blog.`,
      },
      {
        name: "twitter:image",
        content: "https://inboundtech.in/og-image.png",
      },
    ],

    links: [
      {
        rel: "canonical",
        href: `https://inboundtech.in/blog/${params.slug}`,
      },
    ],
  }),

  component: BlogPostPage,
});

function slugToTitle(slug: string) {
  return slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function BlogPostPage() {
  const { slug } = Route.useParams();
  const title = slugToTitle(slug);

  return (
    <PageShell>
      <Section className="pt-32 max-w-3xl">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to blog
        </Link>

        <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-wider mb-4">
          Article
        </span>

        <h1 className="text-4xl sm:text-5xl font-bold text-gradient leading-tight">
          {title}
        </h1>

        <div className="mt-6 flex items-center gap-6 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Dec 2026
          </span>

          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4" />
            8 min read
          </span>
        </div>

        <div className="mt-10 aspect-[16/9] rounded-3xl bg-gradient-brand shadow-glow" />

        <article className="prose prose-invert mt-10 max-w-none space-y-6 text-muted-foreground leading-relaxed">
          <p>
            The digital marketing landscape is more competitive than ever.
            Brands that win in {new Date().getFullYear()} are the ones that
            combine sharp creative, rigorous data, and modern automation. In
            this article, we walk through the exact frameworks we use with our
            clients—from strategy through execution.
          </p>

          <h2 className="text-2xl font-bold text-foreground">
            The Strategy
          </h2>

          <p>
            Start with a clear north-star metric tied to revenue. Then map every
            channel—organic, paid, lifecycle, community—to a specific stage of
            the customer journey. If a channel doesn't map, it doesn't ship.
          </p>

          <h2 className="text-2xl font-bold text-foreground">
            Execution
          </h2>

          <p>
            Execution is where most brands fall short. Ship weekly. Measure
            ruthlessly. Kill what isn't working within 30 days. Double down on
            what is. The compounding effect is enormous.
          </p>

          <h2 className="text-2xl font-bold text-foreground">
            Results
          </h2>

          <p>
            Following this playbook, businesses can achieve significant,
            measurable growth through consistent execution, data-driven
            decisions, and continuous optimization.
          </p>
        </article>
      </Section>

      <CTA />
    </PageShell>
  );
}