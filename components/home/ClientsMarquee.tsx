const industries = [
  "Financial Services",
  "Healthcare",
  "Energy",
  "Consumer Retail",
  "Manufacturing",
  "Public Sector",
  "Private Equity",
  "Technology",
];

export default function ClientsMarquee() {
  const doubled = [...industries, ...industries];

  return (
    <section
      className="py-8 overflow-hidden"
      aria-label="Industries served"
      style={{
        background: "var(--color-bg-raised)",
        borderTop: "1px solid var(--color-rule)",
        borderBottom: "1px solid var(--color-rule)",
      }}
    >
      <div
        className="marquee-track flex whitespace-nowrap"
        style={{ animation: "marquee 30s linear infinite" }}
      >
        {doubled.map((ind, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-8 px-8 uppercase tracking-widest"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-xs)",
              color: "var(--color-text-subtle)",
              letterSpacing: "0.15em",
            }}
          >
            {ind}
            <span style={{ color: "var(--color-accent)" }}>·</span>
          </span>
        ))}
      </div>
    </section>
  );
}
