import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { PageShell, PageHero, Section } from "@/components/site/PageShell";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Inbound Tech | Let's Build Something Great" },
      {
        name: "description",
        content:
          "Get in touch with Inbound Tech. Whether you need a website, digital marketing, branding, or AI automation, we're here to help your business grow.",
      },
      { property: "og:title", content: "Contact Inbound Tech" },
      {
        property: "og:description",
        content:
          "Have a project in mind? Contact Inbound Tech for a free consultation and discover how we can help your business grow.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let's grow <span className="text-gradient-brand">together</span>
          </>
        }
        subtitle="Have a project in mind? We'd love to hear about it."
        breadcrumb="Home / Contact"
      />
      <Section className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-4">
          {[
            { icon: Phone, label: "Phone", value: "+91 82378 44959" },
            { icon: Mail, label: "Email", value: "contact@inboundtech.in" },
            { icon: MapPin, label: "Location", value: "Pune, Maharashtra, India" },
            { icon: Clock, label: "Support", value: "24/7 Available" },
          ].map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rounded-2xl glass p-5 flex items-start gap-4"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-brand shadow-glow">
                <c.icon className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">
                  {c.label}
                </div>
                <div className="text-sm font-medium mt-0.5">{c.value}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="lg:col-span-2 rounded-3xl glass p-8"
        >
          {sent ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="mb-4">
                <CheckCircle2 className="h-16 w-16 text-brand-orange" />
              </motion.div>
              <h3 className="text-2xl font-bold text-gradient">Thanks — we'll be in touch</h3>
              <p className="mt-2 text-muted-foreground">Our team will reach out within 24 hours.</p>
              <Link
                to="/"
                className="mt-6 rounded-full bg-gradient-brand px-6 py-3 text-sm font-medium text-white shadow-glow"
              >
                Back to home
              </Link>
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Your Name" name="name" placeholder="Jane Doe" />
                <Field label="Business Name" name="business" placeholder="Acme Co." />
                <Field label="Phone" name="phone" type="tel" placeholder="+91…" />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  required
                />
                <Field label="Service Needed" name="service" placeholder="e.g. SEO, Ads, Web" />
                {/* <Field label="Budget" name="budget" placeholder="$1k–5k / mo" /> */}
              </div>
              <div className="mt-4">
                <label className="text-xs uppercase tracking-wider text-muted-foreground">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell us about your project…"
                  className="mt-2 w-full rounded-2xl glass px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-purple resize-none"
                />
              </div>
              <button
                type="submit"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-brand px-8 py-3.5 font-medium text-white shadow-glow hover:shadow-glow-orange transition-all hover:scale-[1.02]"
              >
                <Send className="h-4 w-4" /> Send Message
              </button>
            </>
          )}
        </motion.form>
      </Section>
    </PageShell>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-xs uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl glass px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-purple"
      />
    </div>
  );
}
