import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import EncyclopedieClient from "./EncyclopedieClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return buildPageMetadata({
    locale: params.locale,
    key: "encyclopedie",
    path: "/encyclopedie",
  });
}

export default function Page() {
  return <EncyclopedieClient />;
}
