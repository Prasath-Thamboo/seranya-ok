"use client";

import { useNotification } from '@/components/notifications/NotificationProvider';
import { fetchCurrentUser, getAccessToken } from "@/lib/queries/AuthQueries";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BreathRings } from "@/components/ui/Breath";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { LuCheck, LuX, LuLeaf, LuStar, LuShieldCheck, LuInfinity, LuSparkles } from "react-icons/lu";

const BASE_URL =
  process.env.NODE_ENV === "production"
    ? process.env.NEXT_PUBLIC_API_URL_PROD
    : process.env.NEXT_PUBLIC_API_URL_LOCAL || "http://localhost:5000";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 },
  }),
};

const FREE_FEATURE_KEYS = [
  { key: "publicArticles", included: true },
  { key: "yogaIntro", included: true },
  { key: "profile", included: true },
  { key: "editPosts", included: false },
  { key: "editorStatus", included: false },
  { key: "exclusiveResources", included: false },
] as const;

const PREMIUM_FEATURE_KEYS = [
  "allArticles",
  "yogaIntro",
  "profile",
  "editPosts",
  "editorStatus",
  "exclusiveResources",
] as const;

const BENEFIT_KEYS = [
  { key: "curated", icon: <LuLeaf className="h-6 w-6 text-accent" /> },
  { key: "editor", icon: <LuSparkles className="h-6 w-6 text-accent" /> },
  { key: "noCommitment", icon: <LuShieldCheck className="h-6 w-6 text-accent" /> },
  { key: "unlimited", icon: <LuInfinity className="h-6 w-6 text-accent" /> },
] as const;

export const Pricing = () => {
  const t = useTranslations("pricing");
  const tc = useTranslations("common");
  const router = useRouter();
  const { addNotification } = useNotification();
  const [userId, setUserId] = useState<number | null>(null);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCurrentUser()
      .then((user) => {
        if (user?.id) {
          setUserId(user.id);
          setIsSubscribed(user.isSubscribed ?? false);
        }
      })
      .catch(() => setUserId(null));
  }, []);

  const handleSubscription = async () => {
    if (!userId) {
      addNotification("critical", t("notifications.accountRequired"), {
        primaryButtonLabel: t("notifications.createAccount"),
        secondaryButtonLabel: tc("cancel"),
        onPrimaryButtonClick: () => { router.push("/auth/register"); },
        onSecondaryButtonClick: () => {},
      });
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/payment/create-subscription`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getAccessToken()}`,
        },
      });
      const data = await response.json();
      if (data.sessionUrl) {
        window.open(data.sessionUrl, "_blank");
      } else {
        addNotification("critical", tc("retryError"));
      }
    } catch {
      addNotification("critical", t("notifications.subscriptionError"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-page font-sans">
      {/* ── Plans ── */}
      <div className="mx-auto max-w-5xl px-6 py-24">
        <motion.div className="mb-16 text-center" initial="hidden" animate="visible" custom={0} variants={fadeUp}>
          <span className="eyebrow-center mb-6">
            {t("eyebrow")}
          </span>
          <h2 className="mb-4 font-serif text-4xl font-light tracking-[-0.015em] text-ink md:text-5xl">{t("heading")}</h2>
          <p className="mx-auto max-w-xl text-lg text-ink-soft">
            {t("subtitle")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Plan Gratuit */}
          <motion.div
            initial="hidden"
            animate="visible"
            custom={1}
            variants={fadeUp}
            className="flex flex-col rounded-[2rem] border border-line/70 bg-raised p-10"
          >
            <div className="mb-8">
              <p className="mb-3 text-[11px] font-medium font-sans uppercase tracking-[0.28em] text-ink-muted">{t("free.name")}</p>
              <div className="mb-6 flex items-baseline gap-2">
                <span className="font-serif text-7xl font-light tracking-[-0.015em] text-ink">{t("free.price")}</span>
                <span className="text-sm text-ink-muted">{t("perMonth")}</span>
              </div>
              <p className="text-sm text-ink-soft">{t("free.description")}</p>
            </div>

            <ul className="mb-10 flex-1 space-y-3">
              {FREE_FEATURE_KEYS.map((f) => (
                <li key={f.key} className="flex items-center gap-3 text-sm">
                  {f.included
                    ? <LuCheck className="h-4 w-4 flex-shrink-0 text-accent" />
                    : <LuX className="h-4 w-4 flex-shrink-0 text-ink-muted/50" />}
                  <span className={f.included ? "text-ink-soft" : "text-ink-muted/70"}>
                    {t(`free.features.${f.key}`)}
                  </span>
                </li>
              ))}
            </ul>

            <button
              disabled
              className="h-12 w-full cursor-not-allowed rounded-full border border-line text-sm font-sans text-ink-muted"
            >
              {t("free.currentPlan")}
            </button>
          </motion.div>

          {/* Plan Premium */}
          <motion.div
            initial="hidden"
            animate="visible"
            custom={2}
            variants={fadeUp}
            className="relative flex flex-col overflow-hidden rounded-[2rem] bg-forest p-10 text-page shadow-[0_40px_80px_-40px_rgba(35,43,31,0.7)]"
          >
            <BreathRings tone="light" className="-right-24 -top-24 h-80 w-80" />

            <div className="relative mb-8">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-[11px] font-medium font-sans uppercase tracking-[0.28em] text-beige">{t("premium.name")}</p>
                <span className="inline-flex items-center gap-1 rounded-full bg-beige px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-forest">
                  <LuStar className="h-3 w-3" /> {t("premium.badge")}
                </span>
              </div>
              <div className="mb-6 flex items-baseline gap-2">
                <span className="font-serif text-7xl font-light tracking-[-0.015em] text-page">{t("premium.price")}</span>
                <span className="text-sm text-page/60">{t("perMonth")}</span>
              </div>
              <p className="text-sm text-page/75">{t("premium.description")}</p>
            </div>

            <ul className="relative mb-10 flex-1 space-y-3">
              {PREMIUM_FEATURE_KEYS.map((key) => (
                <li key={key} className="flex items-center gap-3 text-sm">
                  <LuCheck className="h-4 w-4 flex-shrink-0 text-beige" />
                  <span className="text-page/85">{t(`premium.features.${key}`)}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={handleSubscription}
              disabled={isSubscribed || loading}
              className={`relative h-12 w-full rounded-full text-sm font-medium transition-all duration-300 ${
                isSubscribed
                  ? "cursor-not-allowed bg-page/10 text-page/60"
                  : "bg-page text-forest hover:bg-white"
              }`}
            >
              {isSubscribed ? t("premium.alreadySubscribed") : loading ? tc("loading") : t("premium.cta")}
            </button>

            {!isSubscribed && (
              <p className="relative mt-3 text-center text-xs text-page/55">{t("premium.noCommitment")}</p>
            )}
          </motion.div>
        </div>
      </div>

      {/* ── Bénéfices ── */}
      <div className="bg-sunken px-6 py-28">
        <div className="mx-auto max-w-5xl">
          <motion.h3
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="title mb-14 text-center"
          >
            {t("benefits.heading")}
          </motion.h3>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFIT_KEYS.map((b, i) => (
              <motion.div
                key={b.key}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                className="rounded-[1.75rem] border border-line/70 bg-raised p-6 shadow-sm transition-all duration-500 ease-calm hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_30px_60px_-30px_rgba(43,36,29,0.25)]"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft [&>svg]:h-5 [&>svg]:w-5">{b.icon}</div>
                <h4 className="mb-2 font-serif text-xl font-normal text-ink">{t(`benefits.${b.key}.title`)}</h4>
                <p className="text-sm leading-relaxed text-ink-soft">{t(`benefits.${b.key}.desc`)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CTA Final ── */}
      <div className="bg-page px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-5 font-serif text-3xl font-light text-ink">{t("finalCta.question")}</p>
          <Link
            href="/contact"
            className="btn-ghost"
          >
            {t("finalCta.link")}
          </Link>
        </motion.div>
      </div>
    </div>
  );
};
