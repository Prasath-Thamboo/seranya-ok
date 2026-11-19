import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import ConfirmEmailChangeClient from "./ConfirmEmailChangeClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return buildPageMetadata({
    locale: params.locale,
    key: "confirmEmailChange",
    robots: { index: false, follow: true },
  });
}

export default function Page() {
  return <ConfirmEmailChangeClient />;
}
