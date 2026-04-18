import Link from "next/link";
import RevealOnView from "@/components/motion/RevealOnView";
import Eyebrow from "@/components/ui/Eyebrow";

const capabilities = [
  {
    number: "01",
    title: "Strategy & Transformation",
    description:
      "Corporate positioning, business model redesign, and large-scale transformation programs for organizations at inflection points.",
    href: "/services#strategy-transformation",
  },
  {
    number: "02",
    title: "Financial Advisory",
    description:
      "Portfolio optimization, capital allocation, and value creation frameworks for financial institutions and sovereign funds.",
    href: "/services#financial-advisory",
  },
  {
    number: "03",
    title: "Digital & Technology",
    description:
      "Enterprise technology transformation grounded in business outcomes — AI strategy, legacy modernization, and digitization at scale.",
    href: "/services#digital-technology",
  },
  {
    number: "04",
    title: "Operations Excellence",
    description:
      "Supply chain resilience, operating model redesign, and net-zero transition planning for industrial and multinational organizations.",
    href: "/services#operations-excellence",
  },
];

export default function CapabilitiesGrid() {
  return (
    <section
      className="py-24 md:py-36"
      aria-labelledby="capabilities-heading"
      style={{
        background: "var(--color-bg-raised)",
        borderTop: "1px solid var(--color-rule)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <RevealOnView>
          <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <Eyebrow className="mb-4">Capabilities</Eyebrow>
              <h2
                id="capabilities-heading"
                className="leading-tight max-w-md"
                style={{
                  fontFamily: "var(--font-headline)",
                  fontSize: "var(--text-3xl)",
                  fontWeight: 400,
                  color: "var(--color-text)",
                }}
              >
                Four practices, one standard
              </h2>
            </div>
            <Link
              href="/services"
              className="self-start md:self-end uppercase tracking-widest transition-colors"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-xs)",
                color: "var(--color-accent)",
                letterSpacing: "0.1em",
              }}
            >
              All services →
            </Link>
          </div>
        </RevealOnView>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px" style={{ background: "var(--color-rule)" }}>
          {capabilities.map(({ number, title, description, href }, i) => (
            <RevealOnView key={number} delay={i * 80}>
              <Link
                href={href}
                className="group block p-8 md:p-10 h-full transition-colors"
                style={{
                  background: "var(--color-bg-raised)",
                }}
              >
                <span
                  className="block mb-6 uppercase tracking-widest transition-colors"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "var(--text-xs)",
                    color: "var(--color-text-subtle)",
                    letterSpacing: "0.15em",
                  }}
                >
                  {number}
                </span>
                <h3
                  className="mb-4 leading-snug transition-colors"
                  style={{
                    fontFamily: "var(--font-headline)",
                    fontSize: "var(--text-xl)",
                    fontWeight: 400,
                    color: "var(--color-text)",
                  }}
                >
                  {title}
                </h3>
                <p
                  className="leading-relaxed"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "var(--text-sm)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  {description}
                </p>
                <span
                  className="mt-6 inline-block uppercase tracking-widest transition-all group-hover:translate-x-1"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "var(--text-xs)",
                    color: "var(--color-accent)",
                    letterSpacing: "0.1em",
                    transitionDuration: "var(--duration-fast)",
                  }}
                >
                  Learn more →
                </span>
              </Link>
            </RevealOnView>
          ))}
        </div>
      </div>
    </section>
  );
}
