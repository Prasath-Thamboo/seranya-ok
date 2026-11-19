import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import AboutClient from "./AboutClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return buildPageMetadata({
    locale: params.locale,
    key: "about",
    path: "/about",
  });
}

export default function Page() {
  return <AboutClient />;
}
