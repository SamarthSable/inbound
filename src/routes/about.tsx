import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageShell, PageHero, Section } from "@/components/site/PageShell";
import { SectionHeader, CTA } from "@/components/site/Shared";
import { Heart, Target, Eye, Sparkles, Users, Award, Rocket, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Brandly — Our Story, Mission & Team" },
      { name: "description", content: "Meet the team behind Brandly. Learn our story, mission, values and how we help brands scale." },
      { property: "og:title", content: "About Brandly" },
      { property: "og:description", content: "Meet the creative growth agency behind 250+ successful brands." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const values = [
  { icon: Heart, title: "Client Obsession", desc: "Your success is our only KPI." },
  { icon: Sparkles, title: "Creative Bravery", desc: "We push boundaries, not templates." },
  { icon: ShieldCheck, title: "Radical Transparency", desc: "No jargon, no smoke, no mirrors." },
  { icon: Rocket, title: "Growth Mindset", desc: "We compound learnings for our clients." },
];

const timeline = [
  { year: "2020", title: "Founded in a garage", desc: "Two friends with a laptop and big dreams." },
  { year: "2021", title: "First 50 clients", desc: "Growth by referral, not ads." },
  { year: "2023", title: "Expanded globally", desc: "Team of 25 across 4 countries." },
  { year: "2025", title: "250+ brands scaled", desc: "$40M+ in tracked client revenue." },
];

const team = [
  { name: "Arjun Mehta", role: "Founder & CEO" },
  { name: "Sofia Reyes", role: "Head of Strategy" },
  { name: "Kai Tanaka", role: "Creative Director" },
  { name: "Nora Al-Sayed", role: "Head of Growth" },
];

function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About us"
        title={<>More than a <span className="text-gradient-brand">marketing agency</span></>}
        subtitle="We're a creative growth partner helping ambitious brands generate leads, build authority, and scale revenue through modern digital solutions."
        breadcrumb="Home / About"
      />

      <Section className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-wider mb-4">
            Our story
          </span>
          <h2 className="text-4xl font-bold mb-6 text-gradient">Built by operators, for operators.</h2>
          <p className="text-muted-foreground mb-4">
            Brandly started in 2020 with a simple belief: most agencies overpromise, underdeliver, and hide behind vanity metrics. We wanted to build something different — a partner that lives and breathes revenue.
          </p>
          <p className="text-muted-foreground">
            Today, we're a team of 25+ senior strategists, designers, and engineers across four countries, trusted by 250+ brands to move their business forward.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: Target, label: "Mission", body: "Empower brands to grow through creativity + data." },
            { icon: Eye, label: "Vision", body: "Redefine what a modern agency looks like." },
            { icon: Users, label: "Team", body: "25+ senior specialists worldwide." },
            { icon: Award, label: "Awards", body: "12+ industry awards & counting." },
          ].map((v, i) => (
            <motion.div
              key={v.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-3xl glass p-6"
            >
              <v.icon className="h-6 w-6 text-brand-orange mb-3" />
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{v.label}</div>
              <div className="text-sm">{v.body}</div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Our values" title={<>What we <span className="text-gradient-brand">stand for</span></>} />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <motion.div key={v.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="rounded-3xl glass p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-brand shadow-glow mb-4">
                <v.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{v.title}</h3>
              <p className="text-sm text-muted-foreground">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Timeline" title={<>The <span className="text-gradient-brand">Brandly journey</span></>} />
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-brand opacity-40" />
          <div className="space-y-10">
            {timeline.map((t, i) => (
              <motion.div key={t.year} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={`relative flex items-center gap-6 md:gap-12 ${i % 2 ? "md:flex-row-reverse" : ""}`}>
                <div className="hidden md:block flex-1" />
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex h-4 w-4 rounded-full bg-gradient-brand shadow-glow" />
                <div className="flex-1 ml-12 md:ml-0 rounded-3xl glass p-6">
                  <div className="text-sm font-bold text-gradient-brand mb-1">{t.year}</div>
                  <h3 className="text-lg font-semibold mb-1">{t.title}</h3>
                  <p className="text-sm text-muted-foreground">{t.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="The team" title={<>Meet the <span className="text-gradient-brand">humans</span></>} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <motion.div key={m.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="text-center">
              <div className="aspect-square rounded-3xl bg-gradient-brand shadow-glow mb-4 flex items-center justify-center text-5xl font-bold text-white">
                {m.name.split(" ").map((p) => p[0]).join("")}
              </div>
              <div className="font-semibold">{m.name}</div>
              <div className="text-sm text-muted-foreground">{m.role}</div>
            </motion.div>
          ))}
        </div>
      </Section>

      <CTA title="Let's build something together" buttonLabel="Start Your Project" />
    </PageShell>
  );
}
