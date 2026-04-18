import Link from "next/link";
import RevealOnView from "@/components/motion/RevealOnView";
import Eyebrow from "@/components/ui/Eyebrow";
import { caseStudies } from "@/content/portfolio";

export default function FeaturedWork() {
  const featured = caseStudies.slice(0, 2);

  return (
    <section
      className="py-24 md:py-36"
      aria-labelledby="work-heading"
      style={{ background: "var(--color-bg)" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <RevealOnView>
          <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <Eyebrow className="mb-4">Selected Work</Eyebrow>
              <h2
                id="work-heading"
                className="leading-tight"
                style={{
                  fontFamily: "var(--font-headline)",
                  fontSize: "var(--text-3xl)",
                  fontWeight: 400,
                  color: "var(--color-text)",
                }}
              >
                Transformations we&apos;ve architected
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="self-start md:self-end uppercase tracking-widest"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-xs)",
                color: "var(--color-accent)",
                letterSpacing: "0.1em",
              }}
            >
              All case studies →
            </Link>
          </div>
        </RevealOnView>

        <div className="flex flex-col gap-px" style={{ background: "var(--color-rule)" }}>
          {featured.map(({ id, client, sector, type, year, title, description, metrics }, i) => (
            <RevealOnView key={id} delay={i * 100}>
              <Link
                href={`/portfolio`}
                className="group flex flex-col md:flex-row md:items-center gap-8 md:gap-16 p-8 md:p-12 transition-colors"
                style={{ background: "var(--color-bg)" }}
              >
                <div className="md:w-24 shrink-0">
                  <span
                    className="uppercase tracking-widest"
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "var(--text-xs)",
                      color: "var(--color-text-subtle)",
                    }}
                  >
                    {year}
                  </span>
                </div>

                <div className="flex-1">
                  <span
                    className="block mb-3 uppercase tracking-widest"
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "var(--text-xs)",
                      color: "var(--color-accent)",
                    }}
                  >
                    {sector} · {type}
                  </span>
                  <h3
                    className="mb-3 leading-snug"
                    style={{
                      fontFamily: "var(--font-headline)",
                      fontSize: "var(--text-2xl)",
                      fontWeight: 400,
                      color: "var(--color-text)",
                    }}
                  >
                    {client} — {title}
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
                </div>

                <div className="flex md:flex-col gap-8 md:gap-4 md:text-right shrink-0">
                  {metrics.map(({ value, label }) => (
                    <div key={label}>
                      <p
                        style={{
                          fontFamily: "var(--font-headline)",
                          fontSize: "var(--text-2xl)",
                          fontWeight: 500,
                          color: "var(--color-accent)",
                          lineHeight: 1,
                        }}
                      >
                        {value}
                      </p>
                      <p
                        className="uppercase tracking-widest mt-1"
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "var(--text-xs)",
                          color: "var(--color-text-subtle)",
                        }}
                      >
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
              </Link>
            </RevealOnView>
          ))}
        </div>
      </div>
    </section>
  );
}
