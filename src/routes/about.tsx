import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageShell, PageHero, Section } from "@/components/site/PageShell";
import { SectionHeader, CTA } from "@/components/site/Shared";
import {
  Heart,
  Target,
  Eye,
  Sparkles,
  Rocket,
  ShieldCheck,
  Lightbulb,
  Handshake,
} from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Inbound Tech | Digital Growth & Technology Partner" },
      {
        name: "description",
        content:
          "Learn about Inbound Tech, our mission, values, and how we help startups and growing businesses scale through technology, marketing, and AI-powered solutions.",
      },
      { property: "og:title", content: "About Inbound Tech" },
      {
        property: "og:description",
        content:
          "Discover the story, mission, and values behind Inbound Tech.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const values = [
  {
    icon: Heart,
    title: "Customer First",
    desc: "Every decision begins with understanding your business goals and delivering real value.",
  },
  {
    icon: Sparkles,
    title: "Innovation",
    desc: "We embrace modern technologies and creative thinking to build smarter digital solutions.",
  },
  {
    icon: ShieldCheck,
    title: "Transparency",
    desc: "Clear communication, honest guidance, and complete visibility throughout every project.",
  },
  {
    icon: Rocket,
    title: "Growth",
    desc: "We build scalable solutions designed to support long-term business success.",
  },
];

/* ------------------------------------------------------------------

Timeline removed for now.

As a startup, it's better not to create fictional milestones,
clients, revenue, or company history.

Uncomment and update once you have genuine milestones.

const timeline = [
  {
    year: "2026",
    title: "Inbound Tech Founded",
    desc: "Started with a mission to help businesses grow through technology."
  }
];

-------------------------------------------------------------------*/

/* ------------------------------------------------------------------

Team section removed for now.

Avoid using fictional employees.
Replace this with your real founders/team once available.

const team = [
  {
    name: "Your Name",
    role: "Founder"
  }
];

-------------------------------------------------------------------*/

function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            Building the future with{" "}
            <span className="text-gradient-brand">
              technology & digital growth
            </span>
          </>
        }
        subtitle="Inbound Tech helps startups and growing businesses build modern websites, strengthen their brands, automate workflows, and accelerate growth through innovative digital solutions."
        breadcrumb="Home / About"
      />

      {/* ================= OUR STORY ================= */}

      <Section className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-wider mb-4">
            Our Story
          </span>

          <h2 className="text-4xl font-bold mb-6 text-gradient">
            Building digital experiences that drive real growth.
          </h2>

          <p className="text-muted-foreground mb-4">
            Inbound Tech was founded with a simple vision—to make high-quality
            digital solutions accessible to startups, small businesses, and
            growing brands.
          </p>

          <p className="text-muted-foreground mb-4">
            We believe every business deserves a technology partner that
            combines creativity, strategy, and innovation to solve real
            challenges—not just deliver projects.
          </p>

          <p className="text-muted-foreground">
            Whether it's building modern websites, growing brands through
            digital marketing, or streamlining operations with AI automation,
            our mission is to create solutions that generate lasting business
            value.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            {
              icon: Target,
              label: "Mission",
              body: "Help businesses grow through technology, creativity, and measurable digital strategies.",
            },
            {
              icon: Eye,
              label: "Vision",
              body: "Become a trusted digital partner for ambitious businesses worldwide.",
            },
            {
              icon: Lightbulb,
              label: "Innovation",
              body: "Continuously adopting modern technologies to deliver smarter solutions.",
            },
            {
              icon: Handshake,
              label: "Commitment",
              body: "Building long-term relationships based on trust, quality, and transparency.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-3xl glass p-6"
            >
              <item.icon className="h-6 w-6 text-brand-orange mb-3" />

              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
                {item.label}
              </div>

              <div className="text-sm">{item.body}</div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ================= VALUES ================= */}

      <Section>
        <SectionHeader
          eyebrow="Our Values"
          title={
            <>
              What drives{" "}
              <span className="text-gradient-brand">
                everything we do
              </span>
            </>
          }
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rounded-3xl glass p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-brand shadow-glow mb-4">
                <value.icon className="h-5 w-5 text-white" />
              </div>

              <h3 className="text-lg font-semibold mb-2">
                {value.title}
              </h3>

              <p className="text-sm text-muted-foreground">
                {value.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ===== PART 2 STARTS FROM HERE ===== */}
          {/* ============================================================
          TIMELINE SECTION
          Uncomment and update once you have real company milestones.
      =============================================================

      <Section>
        <SectionHeader
          eyebrow="Our Journey"
          title={
            <>
              Growing with{" "}
              <span className="text-gradient-brand">
                purpose
              </span>
            </>
          }
        />

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-brand opacity-40" />

          <div className="space-y-10">
            {timeline.map((t, i) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`relative flex items-center gap-6 md:gap-12 ${
                  i % 2 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="hidden md:block flex-1" />

                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex h-4 w-4 rounded-full bg-gradient-brand shadow-glow" />

                <div className="flex-1 ml-12 md:ml-0 rounded-3xl glass p-6">
                  <div className="text-sm font-bold text-gradient-brand mb-1">
                    {t.year}
                  </div>

                  <h3 className="text-lg font-semibold mb-1">
                    {t.title}
                  </h3>

                  <p className="text-sm text-muted-foreground">
                    {t.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      ============================================================ */}

      {/* ============================================================
          TEAM SECTION
          Uncomment once your real team is ready.
      =============================================================

      <Section>
        <SectionHeader
          eyebrow="Meet the Team"
          title={
            <>
              The people behind{" "}
              <span className="text-gradient-brand">
                Inbound Tech
              </span>
            </>
          }
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="text-center"
            >
              <div className="aspect-square rounded-3xl bg-gradient-brand shadow-glow mb-4 flex items-center justify-center text-5xl font-bold text-white">
                {member.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </div>

              <div className="font-semibold">
                {member.name}
              </div>

              <div className="text-sm text-muted-foreground">
                {member.role}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      ============================================================ */}

      {/* ================= CTA ================= */}

      <CTA
        title="Ready to grow your business?"
        subtitle="Let's discuss your goals and create digital solutions that help your business stand out and scale with confidence."
        buttonLabel="Book a Free Consultation"
      />

    </PageShell>
  );
}