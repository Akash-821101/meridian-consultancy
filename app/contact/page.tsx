import type { Metadata } from "next";
import Eyebrow from "@/components/ui/Eyebrow";
import RevealOnView from "@/components/motion/RevealOnView";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Engage Meridian Advisory Group for strategic counsel on your most consequential decisions.",
};

export default function ContactPage() {
  return (
    <>
      <section
        className="pt-40 pb-16 md:pt-52 md:pb-24"
        aria-labelledby="contact-heading"
        style={{ background: "var(--color-bg-sunken)" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <Eyebrow className="mb-6">Engage Meridian</Eyebrow>
          <h1
            id="contact-heading"
            className="max-w-2xl leading-tight"
            style={{ fontFamily: "var(--font-headline)", fontSize: "var(--text-hero)", fontWeight: 300, color: "var(--color-text)" }}
          >
            Let&apos;s talk about your{" "}
            <em style={{ fontStyle: "italic", color: "var(--color-accent)" }}>challenge</em>
          </h1>
        </div>
      </section>

      <section
        className="py-20 md:py-28"
        style={{ background: "var(--color-bg)" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8">
          <div className="md:col-span-7">
            <RevealOnView>
              <h2
                className="mb-8 leading-tight"
                style={{ fontFamily: "var(--font-headline)", fontSize: "var(--text-2xl)", fontWeight: 400, color: "var(--color-text)" }}
              >
                Start the conversation
              </h2>
              <ContactForm />
            </RevealOnView>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <RevealOnView delay={150}>
              <div className="flex flex-col gap-10">
                <div>
                  <span
                    className="block mb-3 uppercase tracking-widest"
                    style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--color-text-subtle)", letterSpacing: "0.12em" }}
                  >
                    London
                  </span>
                  <address
                    className="not-italic"
                    style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--color-text-muted)", lineHeight: 1.8 }}
                  >
                    One Canada Square<br />
                    Canary Wharf<br />
                    London E14 5AB<br />
                    United Kingdom
                  </address>
                </div>

                <div style={{ borderTop: "1px solid var(--color-rule)", paddingTop: "2rem" }}>
                  <span
                    className="block mb-3 uppercase tracking-widest"
                    style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--color-text-subtle)", letterSpacing: "0.12em" }}
                  >
                    New York
                  </span>
                  <address
                    className="not-italic"
                    style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--color-text-muted)", lineHeight: 1.8 }}
                  >
                    1 World Trade Center<br />
                    Suite 8500<br />
                    New York, NY 10007<br />
                    United States
                  </address>
                </div>

                <div style={{ borderTop: "1px solid var(--color-rule)", paddingTop: "2rem" }}>
                  <span
                    className="block mb-3 uppercase tracking-widest"
                    style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--color-text-subtle)", letterSpacing: "0.12em" }}
                  >
                    Direct
                  </span>
                  <a
                    href="mailto:advisory@meridian-group.com"
                    style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", color: "var(--color-accent)" }}
                  >
                    advisory@meridian-group.com
                  </a>
                  <p
                    className="mt-4"
                    style={{ fontFamily: "var(--font-body)", fontSize: "var(--text-xs)", color: "var(--color-text-subtle)", lineHeight: 1.7 }}
                  >
                    We respond to all enquiries within 2 business days. For urgent matters, please indicate
                    this in your message.
                  </p>
                </div>
              </div>
            </RevealOnView>
          </div>
        </div>
      </section>
    </>
  );
}
