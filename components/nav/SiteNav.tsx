"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MobileMenu from "./MobileMenu";
import Logo from "@/components/ui/Logo";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-40 transition-all"
        style={{
          borderBottom: scrolled ? "1px solid var(--color-rule)" : "1px solid transparent",
          background: scrolled ? "oklch(14% 0.01 60 / 0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          transitionDuration: "var(--duration-normal)",
          transitionTimingFunction: "var(--ease-out-expo)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 md:h-20 flex items-center justify-between">
          <Link href="/" aria-label="Meridian Advisory Group home">
            <Logo />
          </Link>

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
            {navLinks.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className="font-mono text-xs tracking-widest uppercase transition-colors"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: active ? "var(--color-accent)" : "var(--color-text-muted)",
                  }}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <Link
              href="/contact"
              className="font-mono text-xs tracking-widest uppercase px-5 py-2.5 transition-colors"
              style={{
                fontFamily: "var(--font-mono)",
                border: "1px solid var(--color-accent)",
                color: "var(--color-accent)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              Engage Us
            </Link>
          </div>

          <button
            ref={menuTriggerRef}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span
              className="block w-6 h-px transition-all"
              style={{
                background: "var(--color-text)",
                transform: menuOpen ? "translateY(4px) rotate(45deg)" : "none",
              }}
            />
            <span
              className="block w-6 h-px transition-all"
              style={{
                background: "var(--color-text)",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-6 h-px transition-all"
              style={{
                background: "var(--color-text)",
                transform: menuOpen ? "translateY(-4px) rotate(-45deg)" : "none",
              }}
            />
          </button>
        </div>
      </header>

      <MobileMenu open={menuOpen} links={navLinks} onClose={() => setMenuOpen(false)} triggerRef={menuTriggerRef} />
    </>
  );
}
