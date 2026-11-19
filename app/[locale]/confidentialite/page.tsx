import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import ConfidentialiteClient from "./ConfidentialiteClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return buildPageMetadata({
    locale: params.locale,
    key: "confidentialite",
    path: "/confidentialite",
  });
}

export default function Page() {
  return <ConfidentialiteClient />;
}
