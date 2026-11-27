"use client";

import React from "react";

interface LegalLayoutProps {
  title: string;
  children: React.ReactNode;
}

/**
 * Gabarit commun aux pages légales (mentions, confidentialité, cookies, RGPD).
 * Prose sobre sur fond ivoire, carte claire, titres serif, liens en accent.
 */
export default function LegalLayout({ title, children }: LegalLayoutProps) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-page font-sans text-ink">
      <div aria-hidden className="pointer-events-none absolute -right-[25%] -top-[30%] h-[700px] w-[700px] rounded-full bg-beige/60 blur-[120px]" />
      <div className="relative mx-auto max-w-3xl px-6 pb-28 pt-40">
        <p className="eyebrow-center mb-6 flex justify-center">Seranya</p>
        <h1 className="display mb-14 text-balance text-center text-5xl leading-[1.02] md:text-6xl">{title}</h1>

        <div
          className="rounded-[2rem] border border-line/70 bg-raised p-7 text-ink-soft md:p-14
            [&_a]:text-accent [&_a]:underline hover:[&_a]:text-accent-hover
            [&_h2]:mb-3 [&_h2]:mt-8 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-normal [&_h2]:text-ink
            [&_li]:mb-1 [&_p]:mb-5 [&_p]:leading-relaxed [&_strong]:text-ink
            [&_table]:w-full [&_table]:text-left [&_th]:border-b [&_th]:border-line [&_th]:py-2 [&_th]:pr-4 [&_th]:font-normal [&_th]:text-ink
            [&_td]:border-b [&_td]:border-line/70 [&_td]:py-2 [&_td]:pr-4 [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-6"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
