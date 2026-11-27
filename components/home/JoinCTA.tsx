"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useAuthState } from "@/lib/hooks/useAuthState";

export default function JoinCTA() {
  const { isLoggedIn } = useAuthState();
  const t = useTranslations("home.hero");

  if (isLoggedIn) return null;

  return (
    <Link
      href="/auth/register"
      className="btn-ghost"
    >
      {t("join")}
    </Link>
  );
}
