import Link from "next/link";
import Logo from "@/components/ui/Logo";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "var(--color-bg-sunken)",
        borderTop: "1px solid var(--color-rule)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          <div className="md:col-span-1">
            <Logo />
            <p
              className="mt-6 leading-relaxed max-w-xs"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-sm)",
                color: "var(--color-text-muted)",
              }}
            >
              Transforming complexity into competitive advantage for global leaders.
            </p>
          </div>

          <div>
            <p
              className="mb-4 uppercase tracking-widest"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-xs)",
                color: "var(--color-text-subtle)",
              }}
            >
              Navigation
            </p>
            <nav aria-label="Footer navigation" className="flex flex-col gap-3">
              {footerLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="transition-colors hover:opacity-100"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "var(--text-sm)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p
              className="mb-4 uppercase tracking-widest"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-xs)",
                color: "var(--color-text-subtle)",
              }}
            >
              Contact
            </p>
            <address
              className="not-italic flex flex-col gap-2"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-sm)",
                color: "var(--color-text-muted)",
              }}
            >
              <span>One Canada Square</span>
              <span>Canary Wharf, London</span>
              <span>E14 5AB, United Kingdom</span>
              <a
                href="mailto:advisory@meridian-group.com"
                className="mt-2 transition-colors"
                style={{ color: "var(--color-accent)" }}
              >
                advisory@meridian-group.com
              </a>
            </address>
          </div>
        </div>

        <div
          className="mt-16 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4"
          style={{ borderTop: "1px solid var(--color-rule)" }}
        >
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-xs)",
              color: "var(--color-text-subtle)",
              letterSpacing: "0.05em",
            }}
          >
            &copy; {year} Meridian Advisory Group. All rights reserved.
          </p>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-xs)",
              color: "var(--color-text-subtle)",
              letterSpacing: "0.05em",
            }}
          >
            Strategic Sovereignty
          </p>
        </div>
      </div>
    </footer>
  );
}
