import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import CompteClient from "./CompteClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return buildPageMetadata({
    locale: params.locale,
    key: "compte",
    robots: { index: false, follow: true },
  });
}

export default function Page() {
  return <CompteClient />;
}
