import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  breadcrumb?: string;
}) {
  return (
    <section className="relative pt-40 pb-20 overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[900px] rounded-full bg-gradient-brand opacity-20 blur-3xl pointer-events-none" />
      <div className="relative mx-auto max-w-5xl px-5 text-center">
        {eyebrow && (
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-brand" />
            {eyebrow}
          </span>
        )}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-gradient leading-[1.05]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 mx-auto max-w-2xl text-lg text-muted-foreground">
            {subtitle}
          </p>
        )}
        {breadcrumb && (
          <p className="mt-6 text-sm text-muted-foreground">{breadcrumb}</p>
        )}
      </div>
    </section>
  );
}

export function Section({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`relative mx-auto max-w-7xl px-5 py-20 ${className}`}>
      {children}
    </section>
  );
}
