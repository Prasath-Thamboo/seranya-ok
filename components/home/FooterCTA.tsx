"use client";

import { LuArrowRight } from "react-icons/lu";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useAuthState } from "@/lib/hooks/useAuthState";

export default function FooterCTA() {
  const { isLoggedIn, isSubscribed } = useAuthState();
  const t = useTranslations("home.footerCta");

  return (
    <div className="relative z-10 mx-auto max-w-2xl text-center">
      <h2 className="display text-balance mb-6 text-5xl leading-[1.02] md:text-7xl">
        {isLoggedIn ? t("titleLoggedIn") : t("titleGuest")}
      </h2>
      <p className="mx-auto mb-10 max-w-md text-lg leading-relaxed text-ink-soft">
        {isSubscribed ? t("subSubscribed") : t("subDefault")}
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        {!isLoggedIn && (
          <Link
            href="/auth/register"
            className="btn-primary"
          >
            {t("createAccount")} <LuArrowRight className="h-4 w-4" />
          </Link>
        )}
        {isLoggedIn && !isSubscribed && (
          <Link
            href="/subscription"
            className="btn-primary"
          >
            {t("subscribe")} <LuArrowRight className="h-4 w-4" />
          </Link>
        )}
        {isSubscribed && (
          <Link
            href="/univers"
            className="btn-primary"
          >
            {t("explore")} <LuArrowRight className="h-4 w-4" />
          </Link>
        )}
        <Link
          href="/contact"
          className="btn-ghost"
        >
          {t("contact")}
        </Link>
      </div>
    </div>
  );
}
