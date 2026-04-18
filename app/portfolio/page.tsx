import type { Metadata } from "next";
import Eyebrow from "@/components/ui/Eyebrow";
import RevealOnView from "@/components/motion/RevealOnView";
import { caseStudies } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Six transformations across financial services, healthcare, energy, retail, public sector, and manufacturing.",
};

export default function PortfolioPage() {
  return (
    <>
      <section
        className="pt-40 pb-24 md:pt-52 md:pb-32"
        aria-labelledby="portfolio-heading"
        style={{ background: "var(--color-bg-sunken)" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <Eyebrow className="mb-6">Portfolio</Eyebrow>
          <h1
            id="portfolio-heading"
            className="max-w-3xl leading-tight"
            style={{ fontFamily: "var(--font-headline)", fontSize: "var(--text-hero)", fontWeight: 300, color: "var(--color-text)" }}
          >
            Transformations
            <br />
            <em style={{ fontStyle: "italic", color: "var(--color-accent)" }}>we&apos;ve architected</em>
          </h1>
        </div>
      </section>

      <section
        className="py-4"
        style={{ background: "var(--color-bg)" }}
        aria-label="Case studies"
      >
        {caseStudies.map(({ id, client, sector, type, year, title, description, metrics }, i) => (
          <RevealOnView key={id} delay={i * 60}>
            <article
              className="group max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16 transition-colors cursor-default"
              style={{ borderBottom: "1px solid var(--color-rule)" }}
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-16">
                <div className="md:w-20 shrink-0">
                  <span
                    className="uppercase tracking-widest"
                    style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--color-text-subtle)" }}
                  >
                    {year}
                  </span>
                </div>

                <div className="flex-1">
                  <span
                    className="block mb-3 uppercase tracking-widest"
                    style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--color-accent)", letterSpacing: "0.1em" }}
                  >
                    {sector} · {type}
                  </span>
                  <h2
                    className="mb-4 leading-snug group-hover:opacity-80 transition-opacity"
                    style={{ fontFamily: "var(--font-headline)", fontSize: "var(--text-2xl)", fontWeight: 400, color: "var(--color-text)" }}
                  >
                    {client} — {title}
                  </h2>
                  <p
                    style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--color-text-muted)", lineHeight: 1.7, maxWidth: "60ch" }}
                  >
                    {description}
                  </p>
                </div>

                <dl className="flex md:flex-col gap-8 md:gap-4 md:text-right shrink-0">
                  {metrics.map(({ value, label }) => (
                    <div key={label}>
                      <dt
                        className="uppercase tracking-widest"
                        style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--color-text-subtle)" }}
                      >
                        {label}
                      </dt>
                      <dd
                        style={{ fontFamily: "var(--font-headline)", fontSize: "var(--text-2xl)", fontWeight: 500, color: "var(--color-accent)", lineHeight: 1 }}
                      >
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          </RevealOnView>
        ))}
      </section>
    </>
  );
}
