import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionHeader, ServiceCard, CTA } from "@/components/site/Shared";
import {
  Search, Target, Facebook, Globe, Palette, Camera, Video, FileText,
  Bot, MessageCircle, Mail, TrendingUp, ShieldCheck, Zap, Users, Clock,
  BarChart3, HeartHandshake, Sparkles, ChevronDown,
} from "lucide-react";
import { useState } from "react";

const services = [
  { icon: Search, title: "SEO", desc: "Rank higher, attract organic traffic that converts." },
  { icon: Target, title: "Google Ads", desc: "High-ROAS paid search campaigns that scale." },
  { icon: Facebook, title: "Meta Ads", desc: "Facebook & Instagram ads that reach the right people." },
  { icon: TrendingUp, title: "Digital Marketing", desc: "Full-funnel strategy across every channel." },
  { icon: Globe, title: "Web Development", desc: "Fast, beautiful, high-converting websites." },
  { icon: Palette, title: "Branding", desc: "Distinctive identities that stand out." },
  { icon: Camera, title: "Photography", desc: "Product & brand photography that sells." },
  { icon: Video, title: "Videography", desc: "Cinematic content for every platform." },
  { icon: FileText, title: "Content Creation", desc: "Words and visuals that build authority." },
  { icon: Bot, title: "AI Automation", desc: "Automate workflows, save 20+ hours a week." },
  { icon: MessageCircle, title: "WhatsApp Marketing", desc: "Turn conversations into customers." },
  { icon: Mail, title: "Email Marketing", desc: "Nurture sequences that drive real revenue." },
];

const whyChoose = [
  { icon: BarChart3, title: "Data Driven", desc: "Every decision backed by real numbers." },
  { icon: Sparkles, title: "Creative Excellence", desc: "Award-worthy work as our baseline." },
  { icon: Users, title: "Experienced Team", desc: "Senior specialists on every project." },
  { icon: ShieldCheck, title: "Transparent Process", desc: "Clear reporting at every stage." },
  { icon: Zap, title: "Fast Delivery", desc: "Ship in weeks, not months." },
  { icon: TrendingUp, title: "Measurable Results", desc: "ROI is the only metric that matters." },
  { icon: HeartHandshake, title: "Dedicated Support", desc: "A partner, not a vendor." },
  { icon: Clock, title: "Affordable Packages", desc: "Enterprise quality at startup pricing." },
];

const process = [
  { n: "01", title: "Discover", desc: "Deep-dive into your business, market, and goals." },
  { n: "02", title: "Strategy", desc: "Craft a bespoke roadmap tied to revenue." },
  { n: "03", title: "Execute", desc: "Design, build, and launch with precision." },
  { n: "04", title: "Optimize", desc: "Test, learn, and scale what works." },
];

const testimonials = [
  { name: "Priya Sharma", role: "Founder, Lumen Skincare", quote: "Brandly transformed our brand and 4x'd our online sales in 6 months. Genuinely the best decision we've made.", rating: 5 },
  { name: "Marcus Chen", role: "CEO, Northgate Realty", quote: "Their Google Ads team is elite. Cost-per-lead dropped 62% and our sales pipeline is overflowing.", rating: 5 },
  { name: "Aisha Verma", role: "Marketing Head, Kairo Foods", quote: "The website they built is stunning and converts at 4.8%. We've never had a partner this dialed in.", rating: 5 },
  { name: "James Okafor", role: "Founder, Zerith Studio", quote: "From branding to launch, every touchpoint felt premium. Our engagement tripled almost overnight.", rating: 5 },
  { name: "Léa Dubois", role: "Director, Maison Vert", quote: "Their creative direction elevated us into a category of one. Sales are up, but the brand equity is priceless.", rating: 5 },
  { name: "Ravi Kapoor", role: "COO, Trailhead Fitness", quote: "The automation stack alone saves our team 30 hours a week. Insanely good ROI.", rating: 5 },
];

const faqs = [
  { q: "How soon can we get started?", a: "Most projects kick off within 5–7 business days after our discovery call and contract signing." },
  { q: "Do you work with early-stage startups?", a: "Absolutely — we tailor packages for every stage, from pre-launch to scale-up." },
  { q: "What industries do you specialize in?", a: "We work across ecommerce, SaaS, healthcare, real estate, hospitality, F&B, and professional services." },
  { q: "How do you measure success?", a: "Every engagement has KPIs tied to revenue: leads, ROAS, CAC, LTV, and conversion rate." },
  { q: "Do you offer month-to-month plans?", a: "Yes. Our retainers are month-to-month with a 30-day notice period." },
  { q: "Will I own the assets you create?", a: "100%. Every asset, campaign, and codebase is transferred to you." },
  { q: "Do you handle both strategy and execution?", a: "Yes — we're a full-service partner, not just consultants." },
  { q: "What's included in the free strategy call?", a: "A 30-min audit of your current marketing, growth opportunities, and a custom roadmap." },
];

export function Home() {
  return (
    <>
      {/* Trusted by */}
      <section className="relative py-14 border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-5">
          <p className="text-center text-xs uppercase tracking-widest text-muted-foreground mb-6">
            Trusted by 250+ ambitious brands worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-60">
            {["LUMEN", "NORTHGATE", "KAIRO", "ZERITH", "MAISON VERT", "TRAILHEAD", "PIXEL FORGE"].map((n) => (
              <span key={n} className="font-display text-xl font-bold tracking-widest text-muted-foreground">
                {n}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="relative mx-auto max-w-7xl px-5 py-24">
        <SectionHeader
          eyebrow="What we do"
          title={<>Services built to <span className="text-gradient-brand">move the needle</span></>}
          subtitle="Everything you need to grow your business online — under one roof."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => <ServiceCard key={s.title} {...s} index={i} />)}
        </div>
      </section>

      {/* Why choose */}
      <section className="relative mx-auto max-w-7xl px-5 py-24">
        <SectionHeader
          eyebrow="Why Brandly"
          title={<>Built different, <span className="text-gradient-brand">by design</span></>}
          subtitle="We combine creativity, data, and technology to deliver exceptional results."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((s, i) => <ServiceCard key={s.title} {...s} index={i} />)}
        </div>
      </section>

      {/* Process */}
      <section className="relative mx-auto max-w-7xl px-5 py-24">
        <SectionHeader
          eyebrow="Our process"
          title={<>Simple. Transparent. <span className="text-gradient-brand">Results.</span></>}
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
          title={<>Real words from <span className="text-gradient-brand">real founders</span></>}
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
                  {t.name.split(" ").map((p) => p[0]).join("")}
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
      <section className="relative mx-auto max-w-7xl px-5 py-24">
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
      </section>

      {/* FAQ */}
      <section className="relative mx-auto max-w-4xl px-5 py-24">
        <SectionHeader
          eyebrow="FAQ"
          title={<>Questions? <span className="text-gradient-brand">Answered.</span></>}
        />
        <div className="space-y-3">
          {faqs.map((f, i) => <FaqItem key={i} {...f} />)}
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
        <ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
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
