import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";

import { PageHero, PageShell, Section } from "@/components/site/PageShell";
import { CTA } from "@/components/site/Shared";

import {
  ArrowRight,
  MonitorSmartphone,
  ShoppingCart,
  Search,
  Megaphone,
  Palette,
  LayoutDashboard,
  BarChart3,
  Smartphone,
  Bot,
} from "lucide-react";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      {
        title: "What We Build | Inbound Tech",
      },
      {
        name: "description",
        content:
          "Professional website development, ecommerce solutions, SEO, branding and digital marketing services.",
      },
    ],
  }),
  component: PortfolioPage,
});

const categories = [
  "All",
  "Web Development",
  "Marketing",
  "Branding",
] as const;

const services = [
  {
    title: "Business Websites",
    category: "Web Development",
    icon: MonitorSmartphone,
    color: "from-violet-600 to-indigo-600",
    description:
      "Modern business websites that build trust and convert visitors into customers.",
    features: [
      "Responsive Design",
      "SEO Friendly",
      "Lightning Fast",
      "Lead Generation",
    ],
    tech: ["React", "Tailwind", "SEO"],
  },

  {
    title: "E-commerce Stores",
    category: "Web Development",
    icon: ShoppingCart,
    color: "from-orange-500 to-red-500",
    description:
      "Beautiful online stores with secure payments and easy product management.",
    features: [
      "Shopping Cart",
      "Online Payments",
      "Inventory",
      "Mobile Friendly",
    ],
    tech: ["React", "Commerce", "Stripe"],
  },

  {
    title: "SEO Optimization",
    category: "Marketing",
    icon: Search,
    color: "from-emerald-500 to-green-600",
    description:
      "Improve search rankings and drive organic traffic to your website.",
    features: [
      "Technical SEO",
      "Local SEO",
      "Keyword Research",
      "Performance",
    ],
    tech: ["SEO", "Analytics", "Search Console"],
  },

  {
    title: "Google & Meta Ads",
    category: "Marketing",
    icon: Megaphone,
    color: "from-cyan-500 to-blue-600",
    description:
      "Performance marketing campaigns focused on generating qualified leads.",
    features: [
      "Google Ads",
      "Meta Ads",
      "Retargeting",
      "Campaign Reports",
    ],
    tech: ["Google Ads", "Meta", "Analytics"],
  },

  {
    title: "Brand Identity",
    category: "Branding",
    icon: Palette,
    color: "from-pink-500 to-purple-600",
    description:
      "Create a memorable visual identity for your business.",
    features: [
      "Logo Design",
      "Brand Guidelines",
      "Color System",
      "Social Assets",
    ],
    tech: ["Figma", "Illustrator", "Branding"],
  },

  {
    title: "Web Applications",
    category: "Web Development",
    icon: LayoutDashboard,
    color: "from-blue-600 to-indigo-700",
    description:
      "Custom dashboards and business applications tailored to your workflow.",
    features: [
      "Dashboards",
      "Authentication",
      "APIs",
      "Admin Panels",
    ],
    tech: ["React", "Node.js", "MongoDB"],
  },

  {
    title: "Analytics Dashboard",
    category: "Marketing",
    icon: BarChart3,
    color: "from-yellow-500 to-orange-500",
    description:
      "Visualize your business performance with powerful reporting dashboards.",
    features: [
      "Traffic",
      "Sales",
      "Conversion",
      "Reports",
    ],
    tech: ["Charts", "Analytics", "Reports"],
  },

  {
    title: "Social Media",
    category: "Marketing",
    icon: Smartphone,
    color: "from-fuchsia-500 to-pink-500",
    description:
      "Grow your brand through consistent and engaging social media marketing.",
    features: [
      "Instagram",
      "Facebook",
      "LinkedIn",
      "Content",
    ],
    tech: ["Meta", "Instagram", "Canva"],
  },

  {
    title: "AI Automation",
    category: "Web Development",
    icon: Bot,
    color: "from-violet-500 to-cyan-500",
    description:
      "Automate repetitive tasks and improve business efficiency using AI.",
    features: [
      "Chatbots",
      "Automation",
      "AI Workflows",
      "Integrations",
    ],
    tech: ["OpenAI", "APIs", "Automation"],
  },
];
function PortfolioPage() {
  const [active, setActive] =
    useState<(typeof categories)[number]>("All");

  const filtered =
    active === "All"
      ? services
      : services.filter(
          (service) => service.category === active
        );

  return (
    <PageShell>
      <PageHero
        eyebrow="What We Build"
        title={
          <>
            Digital solutions that
            <span className="text-gradient-brand"> grow businesses</span>
          </>
        }
        subtitle="From stunning websites to powerful marketing campaigns, we help brands establish a strong online presence and generate measurable results."
        breadcrumb="Home / What We Build"
      />

      <Section>

        {/* Category Filter */}

        <div className="mb-14 flex flex-wrap justify-center gap-3">

          {categories.map((category) => (

            <button
              key={category}
              onClick={() => setActive(category)}
              className={`rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 ${
                active === category
                  ? "bg-gradient-brand text-white shadow-glow"
                  : "glass hover:bg-white/10"
              }`}
            >
              {category}
            </button>

          ))}

        </div>

        {/* Services */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {filtered.map((service, index) => {

            const Icon = service.icon;

            return (

              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -10,
                }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl"
              >

                {/* Glow */}

                <div
                  className={`absolute -right-20 -top-20 h-52 w-52 rounded-full bg-gradient-to-br ${service.color} opacity-20 blur-3xl transition-all duration-500 group-hover:scale-125`}
                />

                <div className="relative p-8">

                  {/* Icon */}

                  <div
                    className={`flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br ${service.color} shadow-xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
                  >
                    <Icon className="h-10 w-10 text-white" />
                  </div>

                  {/* Title */}

                  <h3 className="mt-7 text-2xl font-bold">
                    {service.title}
                  </h3>

                  {/* Description */}

                  <p className="mt-3 leading-7 text-muted-foreground">
                    {service.description}
                  </p>

                  {/* Features */}

                  <div className="mt-7 space-y-3">

                    {service.features.map((feature) => (

                      <div
                        key={feature}
                        className="flex items-center gap-3"
                      >

                        <div
                          className={`h-2 w-2 rounded-full bg-gradient-to-r ${service.color}`}
                        />

                        <span className="text-sm">
                          {feature}
                        </span>

                      </div>

                    ))}

                  </div>

                  {/* Tech */}

                  <div className="mt-8 flex flex-wrap gap-2">

                    {service.tech.map((tech) => (

                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs"
                      >
                        {tech}
                      </span>

                    ))}

                  </div>

                  {/* Button */}
{/* 
                  <button
                    className={`mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r ${service.color} px-5 py-3 font-medium text-white transition-all duration-300 group-hover:gap-4`}
                  >
                    Learn More

                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />

                  </button> */}

                </div>

              </motion.div>

            );

          })}

        </div>
            {/* Why Choose Us */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 rounded-[32px] border border-white/10 bg-gradient-to-br from-violet-600/10 via-transparent to-orange-500/10 p-10"
        >
          <div className="grid gap-10 md:grid-cols-4">

            <div>
              <h3 className="text-4xl font-bold text-gradient-brand">
                100%
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Custom designs tailored to your business.
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-gradient-brand">
                SEO
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Optimized for Google search and performance.
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-gradient-brand">
                Fast
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Lightning-fast websites built with modern technologies.
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-gradient-brand">
                24/7
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Dedicated support whenever you need us.
              </p>
            </div>

          </div>
        </motion.div>

      </Section>

      <CTA
        title="Let's build something amazing together."
        buttonLabel="Start Your Project"
      />
    </PageShell>
  );
}