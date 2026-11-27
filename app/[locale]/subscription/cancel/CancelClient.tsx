"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LuXCircle } from "react-icons/lu";

export default function CancelClient() {
  const t = useTranslations("subscriptionResult.cancel");
  return (
    <main className="flex min-h-screen items-center justify-center bg-page px-6 font-sans text-ink">
      <div className="w-full max-w-md text-center">
        <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-sunken text-ink-muted">
          <LuXCircle className="h-8 w-8" />
        </span>

        <h1 className="mb-4 font-serif text-3xl font-light tracking-[-0.015em] text-ink md:text-5xl">{t("title")}</h1>

        <p className="mb-10 leading-relaxed text-ink-soft">
          {t("text")}
        </p>

        <Link
          href="/subscription"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-accent/50 px-8 py-3 text-sm font-sans text-accent transition-all duration-200 hover:bg-accent-soft"
        >
          {t("back")}
        </Link>
      </div>
    </main>
  );
}
