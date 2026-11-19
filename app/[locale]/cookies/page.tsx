import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import CookiesClient from "./CookiesClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return buildPageMetadata({
    locale: params.locale,
    key: "cookies",
    path: "/cookies",
  });
}

export default function Page() {
  return <CookiesClient />;
}
