"use client";

import React, { useEffect, useState } from "react";
import PageHero from "@/components/ui/PageHero";
import { LotusMark } from "@/components/ui/Breath";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { LuLeaf, LuHeart, LuBookOpen, LuUsers } from "react-icons/lu";
import { getAccessToken } from "@/lib/queries/AuthQueries";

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

const values = [
  { key: "serenity", icon: <LuLeaf className="h-7 w-7 text-accent" /> },
  { key: "kindness", icon: <LuHeart className="h-7 w-7 text-accent" /> },
  { key: "knowledge", icon: <LuBookOpen className="h-7 w-7 text-accent" /> },
  { key: "community", icon: <LuUsers className="h-7 w-7 text-accent" /> },
] as const;

export default function AboutPage() {
  const t = useTranslations("about");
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
      <PageHero eyebrow="Seranya" title={t("title")} subtitle={t("intro")} image={backgroundImage || null} />

      <div className="relative z-10">
        {/* Notre histoire — éditorial */}
        <motion.section
          className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-24 md:grid-cols-12"
          initial="hidden"
          whileInView="visible"
          variants={fadeInUp}
          viewport={{ once: true }}
        >
          <div className="md:col-span-5">
            <h2 className="title">{t("story.title")}</h2>
            <LotusMark className="mt-8 h-8 w-16 text-accent/50" />
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-ink-soft md:col-span-6 md:col-start-7">
            <p className="first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:font-light first-letter:leading-[0.8] first-letter:text-accent">
              {t("story.p1")}
            </p>
            <p>{t("story.p2")}</p>
            <p>
              {t.rich("story.p3", {
                strong: (chunks) => <strong className="font-medium text-ink">{chunks}</strong>,
              })}
            </p>
          </div>
        </motion.section>

        {/* Nos valeurs */}
        <motion.section
          className="mx-auto max-w-6xl px-6 py-16"
          initial="hidden"
          whileInView="visible"
          variants={stagger}
          viewport={{ once: true }}
        >
          <motion.h2 variants={fadeInUp} className="mb-12 text-center font-serif text-3xl md:text-4xl font-light tracking-[-0.015em] text-ink">
            {t("values.title")}
          </motion.h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {values.map((value) => (
              <motion.div
                key={value.key}
                variants={fadeInUp}
                className="rounded-[1.75rem] border border-line/70 bg-raised p-8 shadow-sm transition-all duration-500 ease-calm hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_30px_60px_-30px_rgba(43,36,29,0.25)]"
              >
                <div className="mb-4 flex flex-col gap-5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent [&>svg]:h-5 [&>svg]:w-5">{value.icon}</span>
                  <h3 className="font-serif text-2xl font-normal text-ink">{t(`values.${value.key}.title`)}</h3>
                </div>
                <p className="text-sm leading-relaxed text-ink-soft">{t(`values.${value.key}.description`)}</p>
              </motion.div>
            ))}
          </div>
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
            <h2 className="mb-4 font-serif text-3xl md:text-4xl font-light tracking-[-0.015em] text-ink">{t("cta.title")}</h2>
            <p className="mb-8 leading-relaxed text-ink-soft">
              {t("cta.text")}
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              {!isLoggedIn && (
                <Link
                  href="/auth/register"
                  className="btn-primary transition-all duration-300 ease-calm hover:-translate-y-0.5 hover:bg-accent-hover"
                >
                  {t("cta.register")}
                </Link>
              )}
              <Link
                href="/contact"
                className="btn-ghost transition-all duration-200 hover:border-accent hover:text-accent"
              >
                {t("cta.contact")}
              </Link>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
