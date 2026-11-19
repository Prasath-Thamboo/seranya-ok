import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import PostsClient from "./PostsClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return buildPageMetadata({
    locale: params.locale,
    key: "posts",
    path: "/posts",
  });
}

export default function Page() {
  return <PostsClient />;
}
