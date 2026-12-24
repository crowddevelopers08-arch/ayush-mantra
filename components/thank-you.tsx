"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { COPY, phoneLink, whatsappLink, type Lang } from "./copy";
import { Mandala } from "./botanicals";
import { PageShell } from "./page-shell";

export function ThankYou() {
  const [lang, setLang] = useState<Lang>("en");

  // Show the thank-you in the language the visitor used on the form.
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of a browser-only value after hydration
      if (sessionStorage.getItem("am-lang") === "ta") setLang("ta");
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const f = COPY[lang].form;
  return (
    <PageShell lang={lang}>
      <main className="ty">
        <div className="ty-bg" aria-hidden="true">
          <Mandala className="ty-mandala" />
        </div>
        <div className="ty-card">
          <svg className="ty-check" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="48" />
            <path d="M30 52l13 13 27-29" />
          </svg>
          <h1>{f.tyTitle}</h1>
          <p>{f.tyBody}</p>
          <div className="actions">
            <a className="button gold" href={whatsappLink}>
              {f.tyCta} <span aria-hidden="true">↗</span>
            </a>
            <a className="button ghost" href={phoneLink}>
              {f.tyCall}
            </a>
          </div>
          <Link className="ty-home" href="/">
            ← {f.tyBack}
          </Link>
        </div>
      </main>
    </PageShell>
  );
}
