import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, Section } from "@/components/site/PageShell";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      {
        title: "Terms & Conditions | Inbound Tech",
      },
      {
        name: "description",
        content:
          "Read the Terms & Conditions governing the use of Inbound Tech's website and digital marketing services.",
      },
      {
        property: "og:title",
        content: "Terms & Conditions | Inbound Tech",
      },
      {
        property: "og:description",
        content:
          "Understand the terms governing your use of Inbound Tech's website and services.",
      },
      {
        property: "og:url",
        content: "/terms",
      },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),

  component: TermsPage,
});

function TermsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Legal"
        title={
          <>
            Terms & <span className="text-gradient-brand">Conditions</span>
          </>
        }
        subtitle="Please read these terms carefully before using our website or services."
        breadcrumb="Home / Terms & Conditions"
      />

      <Section className="max-w-4xl space-y-8 text-muted-foreground leading-8">
        <p>
          <strong>Last Updated:</strong> July {new Date().getFullYear()}
        </p>

        <p>
          Welcome to <strong>Inbound Tech</strong>. By accessing or using our
          website and services, you agree to comply with these Terms &
          Conditions. If you do not agree, please refrain from using our
          website or services.
        </p>

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-3">
            1. Our Services
          </h2>

          <p>
            Inbound Tech provides digital marketing, SEO, paid advertising,
            website development, branding, AI automation, content marketing,
            and related technology services. Specific project deliverables,
            timelines, and pricing are defined in individual agreements with
            each client.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-3">
            2. Client Responsibilities
          </h2>

          <p>
            Clients agree to provide accurate information, required content,
            approvals, and timely feedback necessary for successful project
            completion.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-3">
            3. Payments
          </h2>

          <p>
            Payment schedules are agreed upon before project commencement.
            Delayed payments may result in project delays or suspension of
            services until outstanding balances are cleared.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-3">
            4. Intellectual Property
          </h2>

          <p>
            Upon receipt of full payment, ownership of the final approved
            deliverables is transferred to the client unless otherwise agreed
            in writing. Inbound Tech retains ownership of internal processes,
            templates, tools, and proprietary technologies.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-3">
            5. Limitation of Liability
          </h2>

          <p>
            While we strive to deliver high-quality services, Inbound Tech
            cannot guarantee specific business outcomes such as search engine
            rankings, sales, or advertising performance. Our liability is
            limited to the fees paid by the client for the applicable service.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-3">
            6. Third-Party Services
          </h2>

          <p>
            Some projects may involve third-party platforms such as Google,
            Meta, hosting providers, payment gateways, analytics tools, or
            other software services. Their usage is subject to their respective
            terms and policies.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-3">
            7. Termination
          </h2>

          <p>
            Either party may terminate an agreement in accordance with the
            agreed project contract. Any completed work and outstanding invoices
            remain payable upon termination.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-3">
            8. Changes to These Terms
          </h2>

          <p>
            We reserve the right to update these Terms & Conditions at any
            time. Continued use of our website or services constitutes
            acceptance of the updated terms.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-3">
            9. Contact Us
          </h2>

          <p>
            If you have any questions regarding these Terms & Conditions,
            please contact us.
          </p>

          <p className="mt-3">
            <strong>Email:</strong> contact@inboundtech.in
            <br />
            <strong>Website:</strong> www.inboundtech.in
          </p>
        </div>
      </Section>
    </PageShell>
  );
}