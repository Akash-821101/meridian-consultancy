import type { Metadata } from "next";
import Eyebrow from "@/components/ui/Eyebrow";
import RevealOnView from "@/components/motion/RevealOnView";
import Button from "@/components/ui/Button";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Four practices built to address the most complex challenges facing global organizations: strategy, financial advisory, digital transformation, and operations excellence.",
};

export default function ServicesPage() {
  return (
    <>
      <section
        className="pt-40 pb-24 md:pt-52 md:pb-32"
        aria-labelledby="services-heading"
        style={{ background: "var(--color-bg-sunken)" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <Eyebrow className="mb-6">Services</Eyebrow>
          <h1
            id="services-heading"
            className="max-w-3xl leading-tight"
            style={{ fontFamily: "var(--font-headline)", fontSize: "var(--text-hero)", fontWeight: 300, color: "var(--color-text)" }}
          >
            Four practices.{" "}
            <em style={{ fontStyle: "italic", color: "var(--color-accent)" }}>One standard.</em>
          </h1>
        </div>
      </section>

      <section className="py-4" style={{ background: "var(--color-bg)" }}>
        {services.map(({ id, eyebrow, title, description, deliverables, outcomes }, i) => (
          <RevealOnView key={id} delay={i * 80}>
            <article
              id={id}
              className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28"
              style={{ borderBottom: "1px solid var(--color-rule)" }}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                <div className="md:col-span-1">
                  <span
                    className="block uppercase tracking-widest"
                    style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--color-accent)", paddingTop: "0.35rem" }}
                  >
                    {eyebrow}
                  </span>
                </div>
                <div className="md:col-span-11 grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div>
                    <h2
                      className="mb-6 leading-tight"
                      style={{ fontFamily: "var(--font-headline)", fontSize: "var(--text-3xl)", fontWeight: 400, color: "var(--color-text)" }}
                    >
                      {title}
                    </h2>
                    <p
                      className="mb-10 leading-relaxed"
                      style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-base)", color: "var(--color-text-muted)", lineHeight: 1.8 }}
                    >
                      {description}
                    </p>
                    <Button href="/contact" variant="outline">Discuss an engagement</Button>
                  </div>
                  <div className="flex flex-col gap-8">
                    <div>
                      <h3
                        className="mb-4 uppercase tracking-widest"
                        style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--color-text-subtle)", letterSpacing: "0.12em" }}
                      >
                        Deliverables
                      </h3>
                      <ul className="flex flex-col gap-2">
                        {deliverables.map((d) => (
                          <li
                            key={d}
                            className="flex items-start gap-3"
                            style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--color-text-muted)" }}
                          >
                            <span style={{ color: "var(--color-accent)", marginTop: "0.2rem" }}>—</span>
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3
                        className="mb-4 uppercase tracking-widest"
                        style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--color-text-subtle)", letterSpacing: "0.12em" }}
                      >
                        Representative Outcomes
                      </h3>
                      <ul className="flex flex-col gap-2">
                        {outcomes.map((o) => (
                          <li
                            key={o}
                            className="flex items-start gap-3"
                            style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--color-text-muted)" }}
                          >
                            <span style={{ color: "var(--color-accent)", marginTop: "0.2rem" }}>↗</span>
                            {o}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </RevealOnView>
        ))}
      </section>
    </>
  );
}
