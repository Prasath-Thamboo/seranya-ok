import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import MentionsClient from "./MentionsClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return buildPageMetadata({
    locale: params.locale,
    key: "mentions",
    path: "/mentions",
  });
}

export default function Page() {
  return <MentionsClient />;
}
