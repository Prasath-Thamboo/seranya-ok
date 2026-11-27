"use client";

import React from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";

const SOCIALS = [
  { icon: <FaFacebookF className="h-3.5 w-3.5" />, href: "https://facebook.com", label: "Facebook" },
  { icon: <FaXTwitter className="h-3.5 w-3.5" />, href: "https://twitter.com", label: "X" },
  { icon: <FaInstagram className="h-3.5 w-3.5" />, href: "https://instagram.com", label: "Instagram" },
];

const Footer: React.FC<{ onLoad?: () => void }> = () => {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");

  const EXPLORE = [
    { label: tn("blog"), href: "/posts" },
    { label: tn("universe"), href: "/univers" },
    { label: tn("tutorials"), href: "/tutoriels" },
    { label: tn("encyclopedia"), href: "/encyclopedie" },
    { label: tn("awakening"), href: "/eveil" },
    { label: tn("subscription"), href: "/subscription" },
  ];

  const INFO = [
    { label: t("about"), href: "/about" },
    { label: tn("contact"), href: "/contact" },
    { label: t("legal"), href: "/mentions" },
    { label: t("privacy"), href: "/confidentialite" },
    { label: t("cookies"), href: "/cookies" },
    { label: t("myData"), href: "/rgpd" },
  ];

  const colTitle = "mb-5 text-[11px] font-medium uppercase tracking-[0.28em] text-page/50";
  const colLink = "text-sm text-page/80 transition-colors duration-300 hover:text-page";

  return (
    <footer className="relative z-10 overflow-hidden bg-forest font-sans text-page">
      {/* Halo doux en haut à droite */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-accent/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="mb-6 inline-flex items-center gap-3">
              <Image src="/logos/brand/seranya-logo-horizontal-light.svg" alt="Seranya" width={165} height={42} unoptimized className="h-[42px] w-auto" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-page/70">{t("blurb")}</p>
            <div className="mt-8 flex items-center gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-forest-line text-page/70 transition-all duration-300 hover:border-page/50 hover:text-page"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <nav className="md:col-span-3 md:col-start-7" aria-label={t("explore")}>
            <p className={colTitle}>{t("explore")}</p>
            <ul className="space-y-3">
              {EXPLORE.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={colLink}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="md:col-span-3" aria-label={t("info")}>
            <p className={colTitle}>{t("info")}</p>
            <ul className="space-y-3">
              {INFO.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={colLink}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 mt-16 border-t border-forest-line pt-6 sm:flex-row">
          <p className="text-xs text-page/55">{t("rights", { year: new Date().getFullYear() })}</p>
          <p className="font-serif text-sm italic text-page/60">{t("tagline")}</p>
        </div>
        {/* Signature : le nom en très grand, coupé par le bas du footer, comme un horizon */}
        <p
          aria-hidden
          className="pointer-events-none -mb-[0.26em] mt-6 select-none text-center font-serif font-light leading-[0.75] tracking-[-0.04em] text-page/[0.07] text-[22vw] md:text-[13rem]"
          style={{ fontVariationSettings: '"SOFT" 100, "opsz" 144' }}
        >
          Seranya
        </p>

      </div>
    </footer>
  );
};

export default Footer;
