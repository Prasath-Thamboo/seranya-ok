import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import EveilClient from "./EveilClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return buildPageMetadata({
    locale: params.locale,
    key: "eveil",
    path: "/eveil",
  });
}

export default function Page() {
  return <EveilClient />;
}
