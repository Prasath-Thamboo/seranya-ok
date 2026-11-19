import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import ContactClient from "./ContactClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return buildPageMetadata({
    locale: params.locale,
    key: "contact",
    path: "/contact",
  });
}

export default function Page() {
  return <ContactClient />;
}
