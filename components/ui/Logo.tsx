export default function Logo() {
  return (
    <svg
      width="160"
      height="42"
      viewBox="0 0 160 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Meridian Advisory Group"
    >
      <text
        x="0"
        y="20"
        fontFamily="var(--font-headline), serif"
        fontSize="18"
        fontWeight="500"
        fill="var(--color-text)"
        letterSpacing="0.5"
      >
        MERIDIAN
      </text>
      <rect x="0" y="24" width="80" height="1" fill="var(--color-accent)" />
      <text
        x="0"
        y="36"
        fontFamily="var(--font-mono), monospace"
        fontSize="7.5"
        fontWeight="500"
        fill="var(--color-accent)"
        letterSpacing="3"
      >
        ADVISORY GROUP
      </text>
    </svg>
  );
}
