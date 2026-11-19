import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import ConfirmClient from "./ConfirmClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return buildPageMetadata({
    locale: params.locale,
    key: "confirm",
    robots: { index: false, follow: true },
  });
}

export default function Page() {
  return <ConfirmClient />;
}
