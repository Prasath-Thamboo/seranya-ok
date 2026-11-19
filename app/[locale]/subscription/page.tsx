import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import SubscriptionClient from "./SubscriptionClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return buildPageMetadata({
    locale: params.locale,
    key: "subscription",
    path: "/subscription",
  });
}

export default function Page() {
  return <SubscriptionClient />;
}
