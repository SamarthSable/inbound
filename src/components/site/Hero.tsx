import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Play } from "lucide-react";
import heroPerson from "@/assets/hero-person.png";
import {
  BarChart3,
  Search,
  Rocket,
  Target,
  Mail,
  Bot,
  Camera,
  Video,
  Palette,
  Globe,
  MessageCircle,
  TrendingUp,
} from "lucide-react";

const floatingIcons = [
  { Icon: BarChart3, x: "5%", y: "10%", delay: 0, from: "#a855f7", to: "#ec4899" },
  { Icon: Rocket, x: "88%", y: "8%", delay: 0.4, from: "#f97316", to: "#eab308" },
  { Icon: Target, x: "3%", y: "55%", delay: 0.8, from: "#ec4899", to: "#f97316" },
  { Icon: Search, x: "92%", y: "48%", delay: 1.2, from: "#a855f7", to: "#6366f1" },
  { Icon: Mail, x: "10%", y: "88%", delay: 0.6, from: "#eab308", to: "#f97316" },
  { Icon: Bot, x: "85%", y: "82%", delay: 1.0, from: "#8b5cf6", to: "#ec4899" },
  { Icon: TrendingUp, x: "50%", y: "5%", delay: 1.4, from: "#f97316", to: "#a855f7" },
];

export function Hero() {
  return (
    <section className="relative pt-32 lg:pt-40 pb-20 overflow-hidden">
      {/* Glow blobs */}
      <div className="absolute top-20 -left-40 h-[500px] w-[500px] rounded-full bg-brand-purple/40 blur-3xl pointer-events-none" />
      <div className="absolute top-40 -right-40 h-[500px] w-[500px] rounded-full bg-brand-orange/30 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-wider"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-orange opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-orange" />
            </span>
            Now accepting Q1 2026 projects
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tight"
          >
            <span className="text-gradient">Grow Faster.</span>
            <br />
            <span className="text-gradient">Market Smarter.</span>
            <br />
            <span className="text-gradient-brand">Build Stronger.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-6 max-w-xl text-lg text-muted-foreground"
          >
            We help ambitious businesses scale through powerful digital marketing, creative
            branding, high-converting websites, and AI-powered automation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3.5 font-medium text-white shadow-glow hover:shadow-glow-orange transition-all hover:scale-[1.03]"
            >
              Start Your Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-2 rounded-full glass px-6 py-3.5 font-medium hover:bg-white/10 transition-all"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-brand">
                <Play className="h-3 w-3 text-white fill-white ml-0.5" />
              </span>
              View Portfolio
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/10"
          >
            {[
              { n: "250+", l: "Projects Delivered" },
              { n: "98%", l: "Client Satisfaction" },
              { n: "5+", l: "Years Experience" },
              { n: "24/7", l: "Support" },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-3xl font-bold text-gradient-brand">{s.n}</div>
                <div className="mt-1 text-xs text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right visual */}
        <div className="relative h-[600px] lg:h-[700px] hidden md:block">
          {/* Backdrop */}
          <div className="absolute inset-6 rounded-[3rem] bg-gradient-brand opacity-30 blur-2xl animate-pulse-glow" />
          <div className="absolute inset-0 rounded-[3rem] glass" />

          {/* Person */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute inset-0 flex items-end justify-center"
          >
            <motion.img
              src={heroPerson}
              alt="Digital marketing strategist"
              width={1024}
              height={1280}
              className="relative z-10 h-[95%] w-auto object-contain drop-shadow-[0_20px_60px_rgba(168,85,247,0.4)]"
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          {/* Floating icons */}
          {floatingIcons.map(({ Icon, x, y, delay, from, to }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + delay, type: "spring" }}
              style={{ left: x, top: y }}
              className="absolute z-20"
            >
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
                className="flex h-14 w-14 items-center justify-center rounded-2xl glass-strong shadow-glow"
                style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
              >
                <Icon className="h-6 w-6 text-white" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
