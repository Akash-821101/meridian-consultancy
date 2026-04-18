import Link from "next/link";

type ButtonVariant = "primary" | "ghost" | "outline";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: ButtonVariant;
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
}

const styles: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    background: "var(--color-accent)",
    color: "var(--color-bg)",
    border: "1px solid var(--color-accent)",
  },
  ghost: {
    background: "transparent",
    color: "var(--color-text-muted)",
    border: "1px solid var(--color-rule)",
  },
  outline: {
    background: "transparent",
    color: "var(--color-accent)",
    border: "1px solid var(--color-accent)",
  },
};

const baseStyle: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: "var(--text-xs)",
  letterSpacing: "0.1em",
  borderRadius: "var(--radius-sm)",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  gap: "0.5rem",
  padding: "0.75rem 1.5rem",
  transition: `opacity var(--duration-fast) var(--ease-out-expo)`,
  textTransform: "uppercase",
};

export default function Button({
  href,
  onClick,
  variant = "primary",
  children,
  type = "button",
  disabled = false,
  className = "",
}: ButtonProps) {
  const combinedStyle = { ...baseStyle, ...styles[variant], opacity: disabled ? 0.5 : 1 };

  if (href) {
    return (
      <Link href={href} style={combinedStyle} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={combinedStyle}
      className={className}
    >
      {children}
    </button>
  );
}
