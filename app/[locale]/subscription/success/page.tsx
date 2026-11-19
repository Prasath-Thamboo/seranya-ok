import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import SuccessClient from "./SuccessClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return buildPageMetadata({
    locale: params.locale,
    key: "subscriptionSuccess",
    robots: { index: false, follow: false },
  });
}

export default function Page() {
  return <SuccessClient />;
}
