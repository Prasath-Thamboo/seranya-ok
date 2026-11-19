import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import RgpdClient from "./RgpdClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return buildPageMetadata({
    locale: params.locale,
    key: "rgpd",
    path: "/rgpd",
  });
}

export default function Page() {
  return <RgpdClient />;
}
