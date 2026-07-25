import { Link } from "@tanstack/react-router";
import { Sparkles, Facebook, Instagram, Linkedin, Youtube, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/10 bg-[oklch(0.10_0.03_290)]">
      <div className="absolute inset-0 bg-gradient-brand-soft pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-5 pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand shadow-glow">
                <Sparkles className="h-5 w-5 text-white" />
              </span>
              <span className="font-display font-bold text-2xl">
                Inbound<span className="text-gradient-brand">Tech</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-muted-foreground">
              Inbound Tech helps startups, small businesses, and growing brands
              generate more leads, build a stronger online presence, and scale
              through data-driven digital marketing and technology solutions.
            </p>
            <div className="mt-6 flex gap-3">
              {[Facebook, Instagram, Linkedin, Youtube, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="flex h-10 w-10 items-center justify-center rounded-full glass hover:bg-gradient-brand hover:shadow-glow transition-all"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol
            title="Company"
            links={[
              { to: "/about", label: "About" },
              { to: "/portfolio", label: "Portfolio" },
              // { to: "/blog", label: "Blog" },
              { to: "/contact", label: "Contact" },
            ]}
          />

          <FooterCol
            title="Services"
            links={[
              { to: "/services", label: "SEO" },
              { to: "/services", label: "Google Ads" },
              { to: "/services", label: "Meta Ads" },
              { to: "/services", label: "Web Design" },
              { to: "/services", label: "Branding" },
            ]}
          />

          <FooterCol
            title="Resources"
            links={[
              // { to: "/pricing", label: "Pricing" },
              { to: "/industries", label: "Industries" },
              { to: "/privacy", label: "Privacy Policy" },
              { to: "/terms", label: "Terms" },
            ]}
          />
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Inbound Tech. All rights reserved.</p>
          <p>
            Empowering businesses through innovation <span className="text-gradient-brand">♥</span> & digital excellence.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <div>
      <h4 className="font-display font-semibold mb-4">{title}</h4>
      <ul className="space-y-3">
        {links.map((l, i) => (
          <li key={i}>
            <Link
              to={l.to}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
