import Link from "next/link";
import Eyebrow from "@/components/ui/Eyebrow";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-end pb-20 md:pb-32 pt-32 overflow-hidden"
      aria-labelledby="hero-heading"
      style={{ background: "var(--color-bg-sunken)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 60% 40%, oklch(55% 0.15 160 / 0.06) 0%, transparent 70%)",
        }}
      />

      <span
        className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 select-none pointer-events-none"
        aria-hidden="true"
        style={{
          fontFamily: "var(--font-headline)",
          fontSize: "clamp(12rem, 30vw, 28rem)",
          fontWeight: 300,
          color: "oklch(62% 0.16 160 / 0.04)",
          lineHeight: 1,
          letterSpacing: "-0.04em",
        }}
      >
        M
      </span>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-4xl">
          <Eyebrow className="mb-6">The Sovereign Advisory</Eyebrow>

          <h1
            id="hero-heading"
            className="mb-8 leading-[1.02] tracking-tight"
            style={{
              fontFamily: "var(--font-headline)",
              fontSize: "var(--text-hero)",
              fontWeight: 400,
              color: "var(--color-text)",
            }}
          >
            Transforming
            <br />
            Complexity Into{" "}
            <em
              style={{
                color: "var(--color-accent)",
                fontStyle: "italic",
                fontWeight: 300,
              }}
            >
              Competitive
            </em>
            <br />
            Advantage
          </h1>

          <p
            className="mb-12 max-w-2xl leading-relaxed"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-lg)",
              color: "var(--color-text-muted)",
            }}
          >
            Strategic management and business transformation consultancy for global leaders
            navigating unprecedented market shifts.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-7 py-3.5 uppercase tracking-widest transition-opacity hover:opacity-80"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-xs)",
                background: "var(--color-accent)",
                color: "var(--color-bg)",
                borderRadius: "var(--radius-sm)",
                letterSpacing: "0.1em",
              }}
            >
              Our Services
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 uppercase tracking-widest transition-opacity hover:opacity-80"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-xs)",
                border: "1px solid var(--color-rule)",
                color: "var(--color-text-muted)",
                borderRadius: "var(--radius-sm)",
                letterSpacing: "0.1em",
              }}
            >
              Talk to an Expert
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div
          className="mt-20 md:mt-32 pt-8 flex flex-col md:flex-row md:items-center gap-6"
          style={{ borderTop: "1px solid var(--color-rule)" }}
        >
          <span
            className="uppercase tracking-widest shrink-0"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-xs)",
              color: "var(--color-text-subtle)",
            }}
          >
            Industries
          </span>
          <div
            className="flex flex-wrap gap-x-6 gap-y-2"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-xs)",
              color: "var(--color-text-subtle)",
              letterSpacing: "0.08em",
            }}
          >
            {["Financial Services", "Healthcare", "Energy", "Retail", "Manufacturing", "Public Sector"].map(
              (ind) => (
                <span key={ind}>{ind}</span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
