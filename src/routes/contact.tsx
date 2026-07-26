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
    const GOOGLE_SCRIPT_URL =
      import.meta.env.VITE_GOOGLE_SCRIPT_URL;

  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    business: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

const handleInputChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
) => {
  const { name, value } = e.target;

  setForm((prev) => ({
    ...prev,
    [name]: value,
  }));
};

const resetForm = () => {
  setForm({
    name: "",
    business: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
};

const handleSubmit = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  setLoading(true);
  setError("");

  try {
    const formData = new FormData();

    formData.append("name", form.name);
    formData.append("business", form.business);
    formData.append("phone", form.phone);
    formData.append("email", form.email);
    formData.append("service", form.service);
    formData.append("message", form.message);

    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    if (result.success) {
      resetForm();
      setSent(true);
    } else {
      throw new Error(result.message);
    }
  } catch (err) {
    console.error(err);
    setError("Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};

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
            {
              icon: MapPin,
              label: "Location",
              value: `Pune, Maharashtra, India
            Chhatrapati Sambhajinagar, Maharashtra, India`,
            },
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
                <div className="text-sm font-medium mt-0.5 whitespace-pre-line">{c.value}</div>
              </div>
            </motion.div>
          ))}
        </div>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        onSubmit={handleSubmit}
        className="lg:col-span-2 rounded-3xl glass p-8"
      >
        {sent ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="mb-4">
              <CheckCircle2 className="h-16 w-16 text-brand-orange" />
            </motion.div>

            <h3 className="text-2xl font-bold text-gradient">
              Thanks — we'll be in touch
            </h3>

            <p className="mt-2 text-muted-foreground">
              Our team will contact you within 24 hours.
            </p>

            <Link
              to="/"
              className="mt-6 rounded-full bg-gradient-brand px-6 py-3 text-sm font-medium text-white shadow-glow"
            >
              Back to Home
            </Link>
          </div>
        ) : (
          <>
            <div className="grid sm:grid-cols-2 gap-4">

              <Field
                label="Your Name"
                name="name"
                value={form.name}
                onChange={handleInputChange}
                placeholder="John Doe"
                required
              />

              <Field
                label="Business Name"
                name="business"
                value={form.business}
                onChange={handleInputChange}
                placeholder="Inbound Tech"
              />

              <Field
                label="Phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleInputChange}
                placeholder="Your Mobile Numner"
                required
              />

              <Field
                label="Email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleInputChange}
                placeholder="you@company.com"
                required
              />

              <Field
                label="Service Needed"
                name="service"
                value={form.service}
                onChange={handleInputChange}
                placeholder="Website, SEO, Marketing..."
                required
              />

            </div>

            <div className="mt-5">

              <label className="text-xs uppercase tracking-wider text-muted-foreground">
                Message
              </label>

              <textarea
                name="message"
                rows={6}
                value={form.message}
                onChange={handleInputChange}
                required
                placeholder="Tell us about your project..."
                className="mt-2 w-full rounded-2xl glass px-4 py-3 text-sm outline-none resize-none focus:ring-2 focus:ring-brand-purple"
              />

            </div>

            {error && (
              <div className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-brand px-8 py-3.5 font-medium text-white shadow-glow transition-all hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <svg
                    className="h-4 w-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      opacity=".2"
                    />

                    <path
                      fill="currentColor"
                      d="M22 12a10 10 0 00-10-10v4a6 6 0 016 6h4z"
                    />
                  </svg>

                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send Message
                </>
              )}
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
  value,
  onChange,
  type = "text",
  placeholder,
  required = false,
}: {
  label: string;
  name: string;
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="text-xs uppercase tracking-wider text-muted-foreground"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl glass px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-purple"
      />
    </div>
  );
}
