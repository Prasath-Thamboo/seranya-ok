import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import CancelClient from "./CancelClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return buildPageMetadata({
    locale: params.locale,
    key: "subscriptionCancel",
    robots: { index: false, follow: false },
  });
}

export default function Page() {
  return <CancelClient />;
}
