import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={`mb-14 ${center ? "text-center max-w-3xl mx-auto" : ""}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground mb-4">
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-brand" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gradient leading-[1.05]">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>}
    </motion.div>
  );
}

export function ServiceCard({
  icon: Icon,
  title,
  desc,
  index,
}: {
  icon: LucideIcon;
  title: string;
  desc: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group relative rounded-3xl glass p-6 hover:bg-white/[0.06] transition-all hover:-translate-y-1"
    >
      <div className="absolute inset-0 rounded-3xl bg-gradient-brand-soft opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <div className="relative">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-brand shadow-glow mb-5 group-hover:scale-110 transition-transform">
          <Icon className="h-6 w-6 text-white" />
        </div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground">{desc}</p>
        {/* <div className="mt-5 inline-flex items-center gap-1 text-sm text-brand-orange opacity-0 group-hover:opacity-100 transition-opacity">
          Learn more <ArrowUpRight className="h-4 w-4" />
        </div> */}
      </div>
    </motion.div>
  );
}

export function CTA({
  title = "Ready to Grow Your Business?",
  subtitle = "Let's create something amazing together.",
  buttonLabel = "Book a Free Strategy Call",
  to = "/contact",
}: {
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
  to?: string;
}) {
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2.5rem] bg-gradient-brand p-12 md:p-16 text-center shadow-glow"
      >
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 h-40 w-40 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-40 w-40 rounded-full bg-brand-yellow/40 blur-3xl" />
        </div>
        <div className="relative">
          <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4">{title}</h2>
          <p className="text-white/85 mb-8 max-w-xl mx-auto">{subtitle}</p>
          <Link
            to={to}
            className="inline-flex items-center gap-2 rounded-full bg-white text-brand-purple px-8 py-4 font-semibold shadow-2xl hover:scale-105 transition-transform"
          >
            {buttonLabel}
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
