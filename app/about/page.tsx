import type { Metadata } from "next";
import Eyebrow from "@/components/ui/Eyebrow";
import RevealOnView from "@/components/motion/RevealOnView";
import { team } from "@/content/team";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meridian Advisory Group was founded on the conviction that consequential decisions deserve independent counsel — not consensus, not templates.",
};

const principles = [
  { n: "01", title: "Independence above all", body: "We have no implementation arm, no affiliated funds, no preferred vendors. Our only interest is the quality of our counsel." },
  { n: "02", title: "Outcomes, not outputs", body: "We measure success by the impact our clients achieve, not the volume of documents we produce." },
  { n: "03", title: "Intellectual honesty", body: "We tell our clients what the evidence shows, even when it contradicts the prevailing narrative or their instinct." },
  { n: "04", title: "Long-term relationships", body: "The best advisory work happens over years, not engagements. We build partnerships, not transactions." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="pt-40 pb-24 md:pt-52 md:pb-32"
        aria-labelledby="about-heading"
        style={{ background: "var(--color-bg-sunken)" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <Eyebrow className="mb-6">About Meridian</Eyebrow>
          <h1
            id="about-heading"
            className="max-w-3xl leading-tight"
            style={{
              fontFamily: "var(--font-headline)",
              fontSize: "var(--text-hero)",
              fontWeight: 300,
              color: "var(--color-text)",
            }}
          >
            Counsel without{" "}
            <em style={{ fontStyle: "italic", color: "var(--color-accent)" }}>compromise</em>
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section
        className="py-24 md:py-36"
        style={{ background: "var(--color-bg)" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <RevealOnView>
              <p
                className="leading-relaxed"
                style={{
                  fontFamily: "var(--font-headline)",
                  fontSize: "var(--text-2xl)",
                  fontWeight: 300,
                  color: "var(--color-text)",
                  fontStyle: "italic",
                  lineHeight: 1.5,
                }}
              >
                Founded in 2003, Meridian Advisory Group has advised the boards and executive committees of
                some of the world&apos;s most consequential institutions.
              </p>
            </RevealOnView>
          </div>
          <div className="md:col-span-6 md:col-start-7 flex flex-col gap-6">
            <RevealOnView delay={100}>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-base)", color: "var(--color-text-muted)", lineHeight: 1.8 }}>
                Our practice was built on a single conviction: that the most valuable thing we can offer a
                client is independent thinking — not validated by consensus, not shaped by implementation
                revenue, not softened by the desire to be retained.
              </p>
            </RevealOnView>
            <RevealOnView delay={200}>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-base)", color: "var(--color-text-muted)", lineHeight: 1.8 }}>
                We are a pure advisory firm. We have no technology platforms to sell, no implementation
                practice to feed, no affiliated investment products. When we advise, we advise only in the
                interest of the client.
              </p>
            </RevealOnView>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section
        className="py-24 md:py-36"
        aria-labelledby="principles-heading"
        style={{ background: "var(--color-bg-raised)", borderTop: "1px solid var(--color-rule)" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <RevealOnView>
            <Eyebrow className="mb-4">Principles</Eyebrow>
            <h2
              id="principles-heading"
              className="mb-16 leading-tight"
              style={{ fontFamily: "var(--font-headline)", fontSize: "var(--text-3xl)", fontWeight: 400, color: "var(--color-text)" }}
            >
              How we operate
            </h2>
          </RevealOnView>
          <ol className="flex flex-col gap-px" style={{ background: "var(--color-rule)" }}>
            {principles.map(({ n, title, body }, i) => (
              <li
                key={n}
                className="flex flex-col md:flex-row md:items-start gap-6 md:gap-12 p-8 md:p-10"
                style={{ background: "var(--color-bg-raised)" }}
              >
                <RevealOnView delay={i * 60} className="contents">
                  <span className="shrink-0 uppercase tracking-widest" style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--color-accent)", letterSpacing: "0.15em", paddingTop: "0.35rem" }}>{n}</span>
                  <div>
                    <h3 className="mb-3 leading-snug" style={{ fontFamily: "var(--font-headline)", fontSize: "var(--text-xl)", fontWeight: 400, color: "var(--color-text)" }}>{title}</h3>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--color-text-muted)", lineHeight: 1.7 }}>{body}</p>
                  </div>
                </RevealOnView>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Team */}
      <section
        className="py-24 md:py-36"
        aria-labelledby="team-heading"
        style={{ background: "var(--color-bg)" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <RevealOnView>
            <Eyebrow className="mb-4">Leadership</Eyebrow>
            <h2
              id="team-heading"
              className="mb-16 leading-tight"
              style={{ fontFamily: "var(--font-headline)", fontSize: "var(--text-3xl)", fontWeight: 400, color: "var(--color-text)" }}
            >
              The partnership
            </h2>
          </RevealOnView>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px" style={{ background: "var(--color-rule)" }}>
            {team.map(({ name, title, bio, tenure }, i) => (
              <RevealOnView key={name} delay={i * 80}>
                <div className="p-8 md:p-10 h-full" style={{ background: "var(--color-bg)" }}>
                  <span className="block mb-1 uppercase tracking-widest" style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--color-text-subtle)" }}>{tenure}</span>
                  <h3 className="mb-1" style={{ fontFamily: "var(--font-headline)", fontSize: "var(--text-xl)", fontWeight: 500, color: "var(--color-text)" }}>{name}</h3>
                  <span className="block mb-4" style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--color-accent)", letterSpacing: "0.08em" }}>{title}</span>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--color-text-muted)", lineHeight: 1.7 }}>{bio}</p>
                </div>
              </RevealOnView>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 md:py-28 text-center"
        style={{ background: "var(--color-bg-sunken)", borderTop: "1px solid var(--color-rule)" }}
      >
        <div className="max-w-2xl mx-auto px-6">
          <RevealOnView>
            <h2 className="mb-6 leading-tight" style={{ fontFamily: "var(--font-headline)", fontSize: "var(--text-3xl)", fontWeight: 300, color: "var(--color-text)" }}>
              Ready to work together?
            </h2>
            <Button href="/contact" variant="primary">Engage Meridian</Button>
          </RevealOnView>
        </div>
      </section>
    </>
  );
}
