import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CONTACT, phoneLink } from "./copy";

/** Header + footer for standalone pages (thank-you, privacy policy). */
export function PageShell({ children, lang = "en", actions }: { children: ReactNode; lang?: string; actions?: ReactNode }) {
  return (
    <div className="page" data-lang={lang}>
      <header className="page-head">
        <Link href="/" className="logo-chip" aria-label="Ayush Mantra – home">
          <Image src="/logos.png" alt="Ayush Mantra – Ayurvedic Clinic and Wellness Centre" width={200} height={99} preload />
        </Link>
        {actions ?? (
          <nav aria-label="Contact">
            <a className="button ghost small" href={phoneLink}>
              {CONTACT.phoneDisplay}
            </a>
          </nav>
        )}
      </header>
      {children}
      <footer className="page-foot">
        <span>© 2026 Ayush Mantra · Ayurvedic Clinic and Wellness Centre</span>
        <span>
          <Link href="/">Home</Link> · <Link href="/privacy-policy">Privacy policy</Link> · <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </span>
      </footer>
    </div>
  );
}
