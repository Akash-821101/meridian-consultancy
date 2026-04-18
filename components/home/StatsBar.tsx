const stats = [
  { value: "20+", label: "Years Excellence" },
  { value: "340+", label: "Strategic Projects" },
  { value: "$2.4T", label: "Client Revenue Base" },
  { value: "48", label: "Countries Served" },
];

export default function StatsBar() {
  return (
    <section
      className="py-12 md:py-16"
      aria-label="Key metrics"
      style={{
        background: "var(--color-bg-raised)",
        borderTop: "1px solid var(--color-rule)",
        borderBottom: "1px solid var(--color-rule)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col gap-1">
              <dt
                style={{
                  fontFamily: "var(--font-headline)",
                  fontSize: "var(--text-3xl)",
                  fontWeight: 400,
                  color: "var(--color-text)",
                  lineHeight: 1,
                }}
              >
                {value}
              </dt>
              <dd
                className="uppercase tracking-widest"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--text-xs)",
                  color: "var(--color-text-subtle)",
                }}
              >
                {label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
