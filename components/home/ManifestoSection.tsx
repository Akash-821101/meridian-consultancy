import RevealOnView from "@/components/motion/RevealOnView";
import Eyebrow from "@/components/ui/Eyebrow";

export default function ManifestoSection() {
  return (
    <section
      className="py-24 md:py-36"
      aria-labelledby="manifesto-heading"
      style={{ background: "var(--color-bg)" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-start">
          <div className="md:col-span-4 md:sticky md:top-24">
            <RevealOnView>
              <Eyebrow className="mb-4">Our Mandate</Eyebrow>
              <h2
                id="manifesto-heading"
                className="leading-tight"
                style={{
                  fontFamily: "var(--font-headline)",
                  fontSize: "var(--text-3xl)",
                  fontWeight: 400,
                  color: "var(--color-text)",
                }}
              >
                Counsel without compromise
              </h2>
            </RevealOnView>
          </div>

          <div className="md:col-span-7 md:col-start-6 flex flex-col gap-8">
            <RevealOnView delay={100}>
              <blockquote
                style={{
                  fontFamily: "var(--font-headline)",
                  fontSize: "var(--text-2xl)",
                  fontStyle: "italic",
                  fontWeight: 300,
                  color: "var(--color-text)",
                  lineHeight: 1.4,
                  borderLeft: "2px solid var(--color-accent)",
                  paddingLeft: "1.5rem",
                }}
              >
                &ldquo;Meridian exists for leaders who require thinking partners, not order takers — advisors who
                will tell them what they need to hear, not what they want to hear.&rdquo;
              </blockquote>
            </RevealOnView>

            <RevealOnView delay={200}>
              <div
                className="pt-8"
                style={{ borderTop: "1px solid var(--color-rule)" }}
              >
                <p
                  className="leading-relaxed"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "var(--text-base)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  For over two decades, we have partnered with boards and executive committees of the
                  world&apos;s most consequential institutions — not as vendors, but as trusted counsel. Our
                  practice is built on a single conviction: that clear, independent thinking is the scarcest
                  resource in organizations under pressure.
                </p>
              </div>
            </RevealOnView>

            <RevealOnView delay={300}>
              <p
                className="leading-relaxed"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "var(--text-base)",
                  color: "var(--color-text-muted)",
                }}
              >
                We work across strategy, finance, digital transformation, and operations — always in service
                of outcomes, never of process. When the stakes are high and the path forward is uncertain,
                Meridian delivers the clarity that enables decisive action.
              </p>
            </RevealOnView>
          </div>
        </div>
      </div>
    </section>
  );
}
