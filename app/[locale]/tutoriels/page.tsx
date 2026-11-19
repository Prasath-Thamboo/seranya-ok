import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import TutorielsClient from "./TutorielsClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return buildPageMetadata({
    locale: params.locale,
    key: "tutoriels",
    path: "/tutoriels",
  });
}

export default function Page() {
  return <TutorielsClient />;
}
