"use client";

import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { LuWind, LuBrain, LuActivity, LuSun, LuCheck, LuArrowRight } from "react-icons/lu";
import { getAccessToken } from "@/lib/queries/AuthQueries";
import PageHero from "@/components/ui/PageHero";
import { LotusMark } from "@/components/ui/Breath";

const fetchRandomImage = async () => {
  const res = await fetch("/api/getRandomImage");
  const data = await res.json();
  return data.imagePath;
};

const fadeInUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

// Icônes dans le même ordre que `eveil.benefits` dans les fichiers de messages.
const BENEFIT_ICONS = [
  <LuActivity key="body" className="h-5 w-5" />,
  <LuBrain key="mind" className="h-5 w-5" />,
  <LuWind key="breath" className="h-5 w-5" />,
  <LuSun key="daily" className="h-5 w-5" />,
];

type Benefit = { title: string; description: string; points: string[] };

export default function EveilClient() {
  const t = useTranslations("eveil");
  const benefits = t.raw("benefits") as Benefit[];
  const [backgroundImage, setBackgroundImage] = useState<string>("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(!!getAccessToken());
  }, []);

  useEffect(() => {
    fetchRandomImage()
      .then((img) => setBackgroundImage(img))
      .catch(() => setBackgroundImage("/images/backgrounds/placeholder.jpg"));
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-page font-sans text-ink">
      <PageHero
        eyebrow={t("eyebrow")}
        title={<em>{t("heroTitle")}</em>}
        subtitle={t("heroContent")}
        image={backgroundImage || null}
      />

      <div className="relative z-10">
        {/* Introduction — mise en page éditoriale */}
        <motion.section
          className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-24 md:grid-cols-12"
          initial="hidden"
          whileInView="visible"
          variants={fadeInUp}
          viewport={{ once: true }}
        >
          <div className="md:col-span-5">
            <h2 className="title">{t("introTitle")}</h2>
            <LotusMark className="mt-8 h-8 w-16 text-accent/50" />
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-ink-soft md:col-span-6 md:col-start-7">
            <p className="first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:font-light first-letter:leading-[0.8] first-letter:text-accent">
              {t("introP1")}
            </p>
            <p>{t("introP2")}</p>
            <p>{t("introP3")}</p>
          </div>
        </motion.section>

        {/* Grille des bienfaits */}
        <motion.section
          className="mx-auto max-w-6xl px-6 py-16"
          initial="hidden"
          whileInView="visible"
          variants={stagger}
          viewport={{ once: true }}
        >
          <motion.h2 variants={fadeInUp} className="mb-4 text-center font-serif text-3xl md:text-4xl font-light tracking-[-0.015em] text-ink">
            {t("benefitsTitle")}
          </motion.h2>
          <motion.p variants={fadeInUp} className="mx-auto mb-12 max-w-xl text-center text-ink-soft">
            {t("benefitsSubtitle")}
          </motion.p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {benefits.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                variants={fadeInUp}
                className="rounded-[1.75rem] border border-line/70 bg-raised p-8 shadow-sm transition-all duration-500 ease-calm hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_30px_60px_-30px_rgba(43,36,29,0.25)]"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent">
                    {BENEFIT_ICONS[i]}
                  </span>
                  <span className="font-serif text-3xl font-light italic text-accent/30">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mb-3 font-serif text-2xl font-normal text-ink">{benefit.title}</h3>
                <p className="mb-4 text-sm leading-relaxed text-ink-soft">{benefit.description}</p>
                <div className="space-y-2">
                  {benefit.points.map((point) => (
                    <div key={point} className="flex items-center gap-2.5 text-sm text-ink-soft">
                      <LuCheck className="h-3.5 w-3.5 flex-shrink-0 text-accent" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Citation */}
        <motion.section
          className="relative mt-16 overflow-hidden bg-forest px-6 py-28 text-center md:py-36"
          initial="hidden"
          whileInView="visible"
          variants={fadeInUp}
          viewport={{ once: true }}
        >
          <LotusMark className="mx-auto mb-10 h-8 w-16 text-beige" />
          <p className="mx-auto max-w-3xl font-serif text-3xl font-light italic leading-snug text-page md:text-5xl" style={{ fontVariationSettings: '"SOFT" 100, "opsz" 144' }}>
            {t("quote")}
          </p>
        </motion.section>

        {/* Call to action */}
        <motion.section
          className="px-6 py-20 text-center"
          initial="hidden"
          whileInView="visible"
          variants={fadeInUp}
          viewport={{ once: true }}
        >
          <div className="mx-auto max-w-xl">
            <h2 className="mb-4 font-serif text-3xl md:text-4xl font-light tracking-[-0.015em] text-ink">{t("ctaTitle")}</h2>
            <p className="mb-8 leading-relaxed text-ink-soft">{t("ctaText")}</p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/tutoriels"
                className="btn-primary transition-all duration-300 ease-calm hover:-translate-y-0.5 hover:bg-accent-hover"
              >
                {t("ctaButton1")} <LuArrowRight className="h-4 w-4" />
              </Link>
              {!isLoggedIn && (
                <Link
                  href="/auth/register"
                  className="btn-ghost transition-all duration-200 hover:border-accent hover:text-accent"
                >
                  {t("ctaButton2")}
                </Link>
              )}
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
