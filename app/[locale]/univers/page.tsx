import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import UniversClient from "./UniversClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return buildPageMetadata({
    locale: params.locale,
    key: "univers",
    path: "/univers",
  });
}

export default function Page() {
  return <UniversClient />;
}
