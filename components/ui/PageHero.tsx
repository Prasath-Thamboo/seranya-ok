import React from "react";
import Image from "next/image";
import { BreathRings } from "@/components/ui/Breath";

interface PageHeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  /** Suite du titre en italique sauge, sur sa propre ligne. */
  titleItalic?: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Image affichée dans une arche à droite. Sans image : hero centré. */
  image?: string | null;
  children?: React.ReactNode;
}

/**
 * Hero éditorial commun aux pages intérieures (refonte v2) : fond ivoire
 * avec lumière beige diffuse, grand titre serif, arche + cercle qui respire.
 */
export default function PageHero({ eyebrow, title, titleItalic, subtitle, image, children }: PageHeroProps) {
  const withImage = image !== undefined;

  return (
    <section className="relative overflow-hidden bg-page pb-20 pt-36 md:pb-28 md:pt-44">
      <div aria-hidden className="pointer-events-none absolute -right-[25%] -top-[40%] h-[800px] w-[800px] rounded-full bg-beige/60 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -left-[20%] bottom-[-40%] h-[600px] w-[600px] rounded-full bg-accent-soft/80 blur-[110px]" />

      {withImage ? (
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            {eyebrow && <p className="eyebrow mb-7 animate-fade-up">{eyebrow}</p>}
            <h1
              className="display text-balance text-5xl leading-[0.98] animate-fade-up sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "0.08s" }}
            >
              {title}
              {titleItalic && <em className="block">{titleItalic}</em>}
            </h1>
            {subtitle && (
              <p className="mt-8 max-w-lg text-lg leading-relaxed text-ink-soft animate-fade-up" style={{ animationDelay: "0.16s" }}>
                {subtitle}
              </p>
            )}
            {children && (
              <div className="mt-10 animate-fade-up" style={{ animationDelay: "0.24s" }}>
                {children}
              </div>
            )}
          </div>

          <div className="relative mx-auto w-full max-w-[320px] animate-fade-up md:col-span-5 md:max-w-[380px]" style={{ animationDelay: "0.1s" }}>
            <BreathRings className="left-1/2 top-1/2 aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2" />
            <div className="arch arch-45 relative aspect-[4/5] w-full bg-beige shadow-[0_40px_80px_-40px_rgba(43,36,29,0.5)]">
              {image && (
                <Image src={image} alt="" fill priority sizes="(min-width: 768px) 380px, 90vw" className="object-cover" />
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <BreathRings className="left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2" />
          {eyebrow && <p className="eyebrow-center mb-7 animate-fade-up">{eyebrow}</p>}
          <h1 className="display relative text-balance text-5xl leading-[0.98] animate-fade-up sm:text-6xl lg:text-7xl">
            {title}
            {titleItalic && <em className="block">{titleItalic}</em>}
          </h1>
          {subtitle && (
            <p className="relative mx-auto mt-8 max-w-xl text-lg leading-relaxed text-ink-soft animate-fade-up" style={{ animationDelay: "0.12s" }}>
              {subtitle}
            </p>
          )}
          {children && (
            <div className="relative mt-10 animate-fade-up" style={{ animationDelay: "0.2s" }}>
              {children}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
