"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

interface MobileMenuProps {
  open: boolean;
  links: { href: string; label: string }[];
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

export default function MobileMenu({ open, links, onClose, triggerRef }: MobileMenuProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      ref.current?.querySelector<HTMLElement>("a")?.focus();
    } else {
      document.body.style.overflow = "";
      triggerRef?.current?.focus();
    }
    return () => { document.body.style.overflow = ""; };
  }, [open, triggerRef]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      aria-hidden={!open}
      className="md:hidden fixed inset-0 z-30 flex flex-col transition-all"
      style={{
        background: "var(--color-bg-sunken)",
        opacity: open ? 1 : 0,
        pointerEvents: open ? "auto" : "none",
        transform: open ? "translateY(0)" : "translateY(-8px)",
        transitionDuration: "var(--duration-normal)",
        transitionTimingFunction: "var(--ease-out-expo)",
      }}
    >
      <div className="flex-1 flex flex-col justify-center px-8 pt-20">
        <nav aria-label="Mobile navigation" className="flex flex-col gap-8">
          {links.map(({ href, label }, i) => (
            <Link
              key={href}
              href={href}
              tabIndex={open ? 0 : -1}
              className="transition-colors"
              style={{
                fontFamily: "var(--font-headline)",
                fontSize: "var(--text-3xl)",
                color: "var(--color-text)",
                transitionDelay: open ? `${i * 60}ms` : "0ms",
              }}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="p-8">
        <Link
          href="/contact"
          tabIndex={open ? 0 : -1}
          className="inline-block font-mono text-xs tracking-widest uppercase px-6 py-3"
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
    </div>
  );
}
