interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
}

export default function Eyebrow({ children, className = "" }: EyebrowProps) {
  return (
    <span
      className={`block uppercase tracking-widest ${className}`}
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: "var(--text-xs)",
        color: "var(--color-accent)",
        letterSpacing: "0.15em",
      }}
    >
      {children}
    </span>
  );
}
