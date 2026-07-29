import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionHeader, ServiceCard, CTA } from "@/components/site/Shared";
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
  TrendingUp,
  ShieldCheck,
  Zap,
  Users,
  Clock,
  BarChart3,
  HeartHandshake,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

const services = [
    {
    icon: Globe,
    title: "Web Development",
    desc: "Modern, responsive websites built to convert visitors into customers."
  },
  {
    icon: Search,
    title: "SEO",
    desc: "Boost rankings, drive organic traffic, and generate qualified leads."
  },
    {
    icon: TrendingUp,
    title: "Digital Marketing",
    desc: "End-to-end marketing strategies designed to accelerate business growth."
  },
  {
  icon: BarChart3,
  title: "Performance Marketing",
  desc: "ROI-focused advertising campaigns that generate qualified leads, sales, and measurable business growth across Google, Meta, and other digital platforms."
},
    {
    icon: Facebook,
    title: "Meta Ads",
    desc: "Reach the right audience with high-performing Facebook and Instagram ads."
  },

  {
    icon: Target,
    title: "Google Ads",
    desc: "High-converting campaigns that maximize ROI and scale your business."
  },


  {
    icon: Palette,
    title: "Branding",
    desc: "Create memorable brand identities that inspire trust and recognition."
  },
  {
    icon: Camera,
    title: "Photography",
    desc: "Professional product and brand photography that captures attention."
  },
  {
    icon: Video,
    title: "Videography",
    desc: "Engaging videos crafted to increase reach, trust, and conversions."
  },
  {
    icon: FileText,
    title: "Content Creation",
    desc: "Compelling content that educates, engages, and drives customer action."
  },
  {
    icon: Bot,
    title: "AI Automation",
    desc: "Automate repetitive tasks and streamline operations with AI solutions."
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Marketing",
    desc: "Build customer relationships through personalized WhatsApp campaigns."
  },
  {
    icon: Mail,
    title: "Email Marketing",
    desc: "Convert subscribers into loyal customers with targeted email campaigns."
  },
];
const whyChoose = [
  {
    icon: BarChart3,
    title: "Data Driven",
    desc: "Every strategy is backed by analytics, insights, and measurable business outcomes."
  },
  {
    icon: Sparkles,
    title: "Creative Excellence",
    desc: "Designs and campaigns that capture attention and leave a lasting impression."
  },
  {
    icon: Users,
    title: "Experienced Team",
    desc: "Work with seasoned marketers, designers, and developers dedicated to your success."
  },
  {
    icon: ShieldCheck,
    title: "Transparent Process",
    desc: "Regular updates, clear communication, and complete visibility at every stage."
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    desc: "Efficient workflows ensure projects launch quickly without compromising quality."
  },
  {
    icon: TrendingUp,
    title: "Measurable Results",
    desc: "We focus on growth, conversions, and ROI that make a real business impact."
  },
  {
    icon: HeartHandshake,
    title: "Dedicated Support",
    desc: "Your dedicated team is always available to guide, optimize, and support you."
  },
  {
    icon: Clock,
    title: "Affordable Packages",
    desc: "Flexible pricing designed to deliver premium quality within your budget."
  },
];

const process = [
  { n: "01", title: "Discover", desc: "Deep-dive into your business, market, and goals." },
  { n: "02", title: "Strategy", desc: "Craft a bespoke roadmap tied to revenue." },
  { n: "03", title: "Execute", desc: "Design, build, and launch with precision." },
  { n: "04", title: "Optimize", desc: "Test, learn, and scale what works." },
];

// const testimonials = [
//   {
//     name: "Priya Sharma",
//     role: "Founder, Lumen Skincare",
//     quote:
//       "Inbound Tech transformed our brand and 4x'd our online sales in 6 months. Genuinely the best decision we've made.",
//     rating: 5,
//   },
//   {
//     name: "Marcus Chen",
//     role: "CEO, Northgate Realty",
//     quote:
//       "Their Google Ads team is elite. Cost-per-lead dropped 62% and our sales pipeline is overflowing.",
//     rating: 5,
//   },
//   {
//     name: "Aisha Verma",
//     role: "Marketing Head, Kairo Foods",
//     quote:
//       "The website they built is stunning and converts at 4.8%. We've never had a partner this dialed in.",
//     rating: 5,
//   },
//   {
//     name: "James Okafor",
//     role: "Founder, Zerith Studio",
//     quote:
//       "From branding to launch, every touchpoint felt premium. Our engagement tripled almost overnight.",
//     rating: 5,
//   },
//   {
//     name: "Léa Dubois",
//     role: "Director, Maison Vert",
//     quote:
//       "Their creative direction elevated us into a category of one. Sales are up, but the brand equity is priceless.",
//     rating: 5,
//   },
//   {
//     name: "Ravi Kapoor",
//     role: "COO, Trailhead Fitness",
//     quote: "The automation stack alone saves our team 30 hours a week. Insanely good ROI.",
//     rating: 5,
//   },
// ];

const testimonials = [
  {
    name: "Transparent Communication",
    role: "Our Commitment",
    quote:
      "You'll always know what we're working on, why we're doing it, and how it impacts your business.",
    rating: 5,
  },
  {
    name: "Results-Focused",
    role: "Our Approach",
    quote:
      "Every strategy is designed with measurable business growth, not vanity metrics, in mind.",
    rating: 5,
  },
  {
    name: "Dedicated Partnership",
    role: "How We Work",
    quote:
      "We treat every project as our own and work closely with you from start to finish.",
    rating: 5,
  },
];
const faqs = [
  {
    q: "What services do you offer?",
    a: "We provide SEO, Google Ads, Meta Ads, web development, branding, content creation, AI automation, photography, videography, email marketing, and WhatsApp marketing."
  },
  {
    q: "Who do you work with?",
    a: "We partner with startups, small businesses, and growing brands looking to build a stronger online presence and generate measurable results."
  },
  {
    q: "How does the process work?",
    a: "We start with a free discovery call, understand your goals, create a customized strategy, execute the project, and continuously optimize for better results."
  },
  {
    q: "How long does a project take?",
    a: "Project timelines depend on the scope. Most websites are completed within 2–6 weeks, while marketing campaigns can begin within a few days."
  },
  {
    q: "Can I choose only one service?",
    a: "Absolutely. Whether you need a website, SEO, branding, or paid advertising, we'll recommend the solution that best fits your goals."
  },
  {
    q: "Do you offer ongoing support?",
    a: "Yes. We provide ongoing maintenance, marketing, optimization, and support plans to help your business continue growing."
  },
  {
    q: "Will I own my website and creative assets?",
    a: "Yes. Once your project is completed and finalized, all approved assets, designs, and website files belong to you."
  },
  {
    q: "How do we get started?",
    a: "Simply contact us through our website or book a free consultation. We'll discuss your business goals and recommend the best strategy to move forward."
  },
];

export function Home() {
  return (
    <>
      {/* Trusted by */}
      <section className="relative py-14 border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-5">
          <p className="mb-6 text-center text-xs uppercase tracking-widest text-muted-foreground">
            Helping businesses build, grow & scale digitally
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-70">
            {[
              "WEBSITES",
              "ECOMMERCE",
              "SEO",
              "GOOGLE ADS",
              "META ADS",
              "BRANDING",
              "AUTOMATION",
            ].map((item) => (
              <span
                key={item}
                className="font-display text-xl font-bold tracking-widest text-muted-foreground"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="relative mx-auto max-w-7xl px-5 py-24">
        <SectionHeader
          eyebrow="What we do"
          title={
            <>
              Services built to <span className="text-gradient-brand">move the needle</span>
            </>
          }
          subtitle="Everything you need to grow your business online — under one roof."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <ServiceCard key={s.title} {...s} index={i} />
          ))}
        </div>
      </section>

      {/* Why choose */}
      <section className="relative mx-auto max-w-7xl px-5 py-24">
        <SectionHeader
          eyebrow="Why Inbound Tech"
          title={
            <>
              Built different, <span className="text-gradient-brand">by design</span>
            </>
          }
          subtitle="We combine creativity, data, and technology to deliver exceptional results."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((s, i) => (
            <ServiceCard key={s.title} {...s} index={i} />
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="relative mx-auto max-w-7xl px-5 py-24">
        <SectionHeader
          eyebrow="Our process"
          title={
            <>
              Simple. Transparent. <span className="text-gradient-brand">Results.</span>
            </>
          }
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative rounded-3xl glass p-8"
            >
              <div className="text-6xl font-bold text-gradient-brand mb-4">{p.n}</div>
              <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative mx-auto max-w-7xl px-5 py-24">
        <SectionHeader
          eyebrow="Client love"
          title={
            <>
              Why Brands <span className="text-gradient-brand">Choose Us</span>
            </>
          }
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="rounded-3xl glass p-7 relative"
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 text-brand-purple/30" />
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-brand-yellow text-brand-yellow" />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-6">{t.quote}</p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-brand font-semibold text-white">
                  {t.name
                    .split(" ")
                    .map((p) => p[0])
                    .join("")}
                </div>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing preview */}
      {/* <section className="relative mx-auto max-w-7xl px-5 py-24">
        <SectionHeader
          eyebrow="Pricing"
          title={<>Flexible plans for <span className="text-gradient-brand">every stage</span></>}
        />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { name: "Starter", price: "$999", desc: "For small businesses", features: ["Social media management", "10 posts per month", "Basic reporting", "Monthly strategy call"], featured: false },
            { name: "Growth", price: "$1,999", desc: "Most popular", features: ["Everything in Starter", "Meta + Google Ads", "Bi-weekly strategy call", "Advanced reporting", "Priority support"], featured: true },
            { name: "Premium", price: "$3,999", desc: "For established businesses", features: ["Everything in Growth", "SEO + Content", "Dedicated account manager", "Custom automations", "Weekly reporting"], featured: false },
          ].map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative rounded-3xl p-8 ${p.featured ? "bg-gradient-brand shadow-glow" : "glass"}`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-white text-brand-purple px-4 py-1 text-xs font-bold">
                  MOST POPULAR
                </span>
              )}
              <h3 className={`text-xl font-semibold ${p.featured ? "text-white" : ""}`}>{p.name}</h3>
              <p className={`text-sm mt-1 ${p.featured ? "text-white/80" : "text-muted-foreground"}`}>{p.desc}</p>
              <div className={`mt-6 text-5xl font-bold ${p.featured ? "text-white" : "text-gradient-brand"}`}>{p.price}<span className="text-sm font-normal opacity-70">/mo</span></div>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className={`flex items-start gap-2 text-sm ${p.featured ? "text-white/90" : ""}`}>
                    <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${p.featured ? "bg-white/20" : "bg-gradient-brand"}`}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`mt-8 w-full rounded-full py-3 font-medium transition-all hover:scale-[1.02] ${p.featured ? "bg-white text-brand-purple" : "bg-gradient-brand text-white"}`}>
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </section> */}

      {/* FAQ */}
      <section className="relative mx-auto max-w-4xl px-5 py-24">
        <SectionHeader
          eyebrow="FAQ"
          title={
            <>
              Questions? <span className="text-gradient-brand">Answered.</span>
            </>
          }
        />
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <FaqItem key={i} {...f} />
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl glass overflow-hidden"
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-white/5 transition-colors"
      >
        <span className="font-medium">{q}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <p className="px-6 pb-5 text-sm text-muted-foreground">{a}</p>
      </motion.div>
    </motion.div>
  );
}
