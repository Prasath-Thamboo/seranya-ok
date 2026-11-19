import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import ForgotPasswordClient from "./ForgotPasswordClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return buildPageMetadata({
    locale: params.locale,
    key: "forgotPassword",
    robots: { index: false, follow: true },
  });
}

export default function Page() {
  return <ForgotPasswordClient />;
}
