import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, Section } from "@/components/site/PageShell";
import { ServiceCard, CTA } from "@/components/site/Shared";
import {
  Search,
  Target,
  Facebook,
  Globe,
  Palette,
  Camera,
  Video,
  FileText,
  Bot,
  MessageCircle,
  Mail,
  BarChart3,
  TrendingUp,
  ShoppingBag,
  LayoutTemplate,
} from "lucide-react";

export const Route = createFileRoute("/services")({
head: () => ({
  meta: [
    {
      title:
        "Digital Marketing & Web Development Services | Inbound Tech",
    },
    {
      name: "description",
      content:
        "Explore Inbound Tech's digital marketing services including SEO, Google Ads, Meta Ads, web development, branding, AI automation, content marketing, and more to help your business grow online.",
    },
    {
      property: "og:title",
      content:
        "Digital Marketing & Web Development Services | Inbound Tech",
    },
    {
      property: "og:description",
      content:
        "Performance-driven digital marketing, website development, branding, AI automation, and business growth solutions.",
    },
    {
      property: "og:url",
      content: "/services",
    },
  ],
  links: [{ rel: "canonical", href: "/services" }],
}),
  component: ServicesPage,
});

const services = [
    {
    icon: Globe,
    title: "Website Development",
    desc: "Build modern, responsive, and SEO-friendly websites that provide an exceptional user experience and convert visitors into customers.",
  },
  {
    icon: Search,
    title: "Search Engine Optimization",
    desc: "Improve your Google rankings with technical SEO, keyword research, on-page optimization, and content strategies that drive long-term organic growth.",
  },
   {
    icon: Facebook,
    title: "Meta Ads",
    desc: "Reach your ideal customers on Facebook and Instagram through targeted campaigns designed to increase engagement, leads, and sales.",
  },
  {
    icon: Target,
    title: "Google Ads",
    desc: "Launch high-performing Google Ads campaigns focused on generating quality leads, increasing conversions, and maximizing your advertising budget.",
  },
 
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    desc: "Comprehensive digital marketing strategies combining SEO, paid advertising, social media, and analytics to grow your business online.",
  },
{
  icon: BarChart3,
  title: "Performance Marketing",
  desc: "ROI-driven marketing campaigns focused on generating qualified leads, increasing conversions, and maximizing return on ad spend through data-driven optimization.",
},
  {
    icon: LayoutTemplate,
    title: "Landing Pages",
    desc: "High-converting landing pages optimized for lead generation, advertising campaigns, and product launches.",
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce Development",
    desc: "Create scalable online stores with secure payments, intuitive navigation, and seamless shopping experiences.",
  },
  {
    icon: Palette,
    title: "Branding & Identity",
    desc: "Develop a memorable brand identity through professional logos, visual systems, brand guidelines, and creative design.",
  },
  {
    icon: Camera,
    title: "Photography",
    desc: "Professional product, corporate, and promotional photography that strengthens your brand image.",
  },
  {
    icon: Video,
    title: "Videography",
    desc: "Engaging promotional videos, product showcases, social media reels, and corporate videos tailored for modern audiences.",
  },
  {
    icon: FileText,
    title: "Content Marketing",
    desc: "Create SEO-focused blogs, website content, marketing copy, and valuable resources that build trust and attract customers.",
  },
  {
    icon: Bot,
    title: "AI Automation",
    desc: "Automate repetitive business processes, improve efficiency, and enhance customer experiences using AI-powered solutions.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Marketing",
    desc: "Connect with customers instantly through personalized WhatsApp campaigns, broadcasts, and automated messaging.",
  },
  {
    icon: Mail,
    title: "Email Marketing",
    desc: "Design personalized email campaigns and automation workflows that nurture leads and improve customer retention.",
  },
];
function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Our services"
        title={
          <>
            Everything you need to <span className="text-gradient-brand">grow</span>
          </>
        }
        subtitle="End-to-end digital marketing solutions built to scale your business online."
        breadcrumb="Home / Services"
      />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.title} {...s} index={i} />
          ))}
        </div>
      </Section>
      <CTA
        title="Need a custom solution?"
        subtitle="Let's discuss how we can help your business grow."
        buttonLabel="Discover Your Project"
      />
    </PageShell>
  );
}
