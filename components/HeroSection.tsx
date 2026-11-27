// seranyanext/components/HeroSection.tsx

import React from "react";
import Image from "next/image";
import { BreathRings } from "@/components/ui/Breath";

interface HeroSectionProps {
  backgroundImage: string;
  title: string;
  titleColor?: string;
  strongTitle: string;
  strongTitleColor?: string;
  content: string;
  contentColor?: string;
  button1Text: string;
  button1Url: string;
  button1BgColor?: string;
  button2Text: string;
  button2Url: string;
  button2BgColor?: string;
}

/**
 * Hero des pages de contenu (refonte v2) — mise en page éditoriale claire :
 * titre serif à gauche (seconde ligne en italique sauge), image en arche à
 * droite entourée du cercle qui respire. Les props de couleur héritées sont
 * optionnelles et ignorées : le hero suit la charte.
 */
const HeroSection: React.FC<HeroSectionProps> = ({
  backgroundImage,
  title,
  strongTitle,
  content,
  button1Text,
  button1Url,
  button2Text,
  button2Url,
}) => {
  return (
    <section className="relative overflow-hidden bg-page pb-20 pt-36 md:pb-28 md:pt-40">
      <div aria-hidden className="pointer-events-none absolute -right-[25%] -top-[40%] h-[800px] w-[800px] rounded-full bg-beige/60 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-7">
          <h1 className="display text-balance text-5xl leading-[0.98] animate-fade-up sm:text-6xl lg:text-7xl">
            {title}{" "}
            <em className="block">{strongTitle}</em>
          </h1>
          <p
            className="mt-8 max-w-lg text-lg leading-relaxed text-ink-soft animate-fade-up"
            style={{ animationDelay: "0.15s" }}
          >
            {content}
          </p>
          <div className="mt-10 flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: "0.25s" }}>
            <a href={button1Url} className="btn-primary">
              {button1Text}
            </a>
            <a href={button2Url} className="btn-ghost">
              {button2Text}
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[340px] animate-fade-up md:col-span-5 md:max-w-[380px]" style={{ animationDelay: "0.1s" }}>
          <BreathRings className="left-1/2 top-1/2 aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2" />
          <div className="arch arch-45 relative aspect-[4/5] w-full shadow-[0_40px_80px_-40px_rgba(43,36,29,0.5)]">
            <Image
              src={backgroundImage}
              alt=""
              fill
              priority
              sizes="(min-width: 768px) 380px, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
