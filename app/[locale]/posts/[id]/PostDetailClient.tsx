"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { fetchPostById, fetchPosts } from "@/lib/queries/PostQueries";
import { fetchCurrentUser, getAccessToken } from "@/lib/queries/AuthQueries";
import { PostModel } from "@/lib/models/PostModels";
import { Skeleton, Image as AntImage } from "antd";
import Badge from "@/components/Badge";
import CommentSection from "@/components/CommentSection";
import SubscriptionLock from "@/components/SubscriptionLock";
import Masonry from "react-masonry-css";
import { Link } from "@/i18n/navigation";
import Image from "next/image";

// Typographie française : espace insécable avant « : ; ? ! » (évite une ponctuation seule en début de ligne).
const frenchSpacing = (text?: string | null) => (text ? text.replace(/ ([:;?!»])/g, " $1") : text);

const PostDetailPage = () => {
  const params = useParams();
  const locale = useLocale();
  const t = useTranslations("postDetail");
  const id = params?.id ? (Array.isArray(params.id) ? params.id[0] : params.id) : null;

  const [post, setPost] = useState<PostModel | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<PostModel[]>([]);
  const [loadingPost, setLoadingPost] = useState<boolean>(true);
  const [loadingRelatedPosts, setLoadingRelatedPosts] = useState<boolean>(true);
  const [notFound, setNotFound] = useState<boolean>(false);
  const [isPrivileged, setIsPrivileged] = useState<boolean>(false);
  const [isSubscribed, setIsSubscribed] = useState<boolean>(false);
  const [loadingUser, setLoadingUser] = useState<boolean>(true);

  useEffect(() => {
    if (!getAccessToken()) {
      setLoadingUser(false);
      return;
    }
    fetchCurrentUser()
      .then((user: any) => {
        setIsPrivileged(user?.role === "ADMIN" || user?.role === "EDITOR");
        setIsSubscribed(!!user?.isSubscribed);
      })
      .catch(() => {})
      .finally(() => setLoadingUser(false));
  }, []);

  const hasFullAccess = isPrivileged || isSubscribed;

  useEffect(() => {
    const fetchPost = async () => {
      if (id) {
        try {
          const fetchedPost = await fetchPostById(parseInt(id, 10), locale);
          setPost(fetchedPost);
        } catch (error) {
          console.error("Error fetching post:", error);
          setNotFound(true);
        } finally {
          setLoadingPost(false);
        }
      }
    };
    fetchPost();
  }, [id, locale]);

  useEffect(() => {
    const fetchRelatedPosts = async () => {
      if (post) {
        try {
          const fetchedPosts = await fetchPosts(locale);
          setRelatedPosts(fetchedPosts.filter((p) => p.type === post.type && p.id !== post.id));
        } catch (error) {
          console.error("Error fetching related posts:", error);
        } finally {
          setLoadingRelatedPosts(false);
        }
      }
    };
    fetchRelatedPosts();
  }, [post, locale]);

  if (!loadingPost && notFound) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-page px-4 text-center font-sans text-ink">
        <p className="mb-4 font-serif text-2xl">{t("notFound")}</p>
        <Link href="/posts" className="text-accent underline transition-colors hover:text-accent-hover">
          {t("backToPosts")}
        </Link>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-page font-sans text-ink">
      <div aria-hidden className="pointer-events-none absolute -right-[20%] -top-[20%] h-[700px] w-[700px] rounded-full bg-beige/60 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-10 pt-36 sm:px-6 md:pt-44">
        {/* En-tête éditorial */}
        {loadingPost ? (
          <Skeleton active paragraph={{ rows: 4 }} />
        ) : (
          <header className="mx-auto max-w-3xl text-center">
            <Link href="/posts" className="eyebrow-center mb-8 transition-opacity hover:opacity-70">
              {t("backToPosts")}
            </Link>
            <div className="mb-6 flex justify-center gap-2">
              <Badge role={post?.type || "DEFAULT"} />
              {isPrivileged && post?.publishedAt && new Date(post.publishedAt) > new Date() && (
                <Badge type={t("scheduled", { date: new Date(post.publishedAt).toLocaleDateString(locale) })} />
              )}
            </div>
            <h1 className="display text-balance text-4xl leading-[1.04] sm:text-5xl md:text-6xl">{frenchSpacing(post?.title)}</h1>
            {post?.subtitle && (
              <p className="mx-auto mt-6 max-w-2xl font-serif text-xl font-light italic text-ink-soft sm:text-2xl">
                {frenchSpacing(post.subtitle)}
              </p>
            )}
            {post?.createdAt && (
              <p className="mt-6 text-xs uppercase tracking-[0.24em] text-ink-muted">
                {new Date(post.createdAt).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" })}
              </p>
            )}
          </header>
        )}

        {post?.headerImage && (
          <div className="relative mx-auto mt-14 aspect-[16/8] max-w-5xl overflow-hidden rounded-t-[999px] rounded-b-[2rem] shadow-[0_40px_80px_-40px_rgba(43,36,29,0.5)]">
            <Image src={post.headerImage} alt="" fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
          </div>
        )}

        <div className="mx-auto mt-16 max-w-2xl">
          {loadingPost ? (
            <Skeleton active paragraph={{ rows: 6 }} />
          ) : (
              <article>
                {loadingUser ? (
                  <Skeleton active paragraph={{ rows: 5 }} />
                ) : hasFullAccess ? (
                  <div
                    className="text-lg leading-[1.8] text-ink-soft [&>p:first-child]:first-letter:float-left [&>p:first-child]:first-letter:mr-3 [&>p:first-child]:first-letter:font-serif [&>p:first-child]:first-letter:text-7xl [&>p:first-child]:first-letter:font-light [&>p:first-child]:first-letter:leading-[0.8] [&>p:first-child]:first-letter:text-accent [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_blockquote]:my-8 [&_blockquote]:border-l-2 [&_blockquote]:border-accent [&_blockquote]:pl-6 [&_blockquote]:font-serif [&_blockquote]:text-2xl [&_blockquote]:italic [&_blockquote]:text-ink [&_h2]:mb-4 [&_h2]:mt-12 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:font-light [&_h2]:text-ink [&_h3]:mb-3 [&_h3]:mt-8 [&_h3]:font-serif [&_h3]:text-2xl [&_h3]:font-normal [&_h3]:text-ink [&_li]:mb-2 [&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-6 [&_ul]:mb-6 [&_ul]:list-disc [&_ul]:pl-6"
                    dangerouslySetInnerHTML={{ __html: post?.content || t("notFound") }}
                  />
                ) : (
                  <div className="relative min-h-[300px]">
                    {post?.intro && (
                      <p className="select-none text-ink-soft blur-[2px]">{post.intro}</p>
                    )}
                    <SubscriptionLock message={t("locked")} />
                  </div>
                )}

                {post?.gallery && post.gallery.length > 0 && (
                  <div className="mt-12">
                    <h2 className="mb-8 font-serif text-2xl font-normal text-ink">{t("gallery")}</h2>
                    <Masonry
                      breakpointCols={{ default: 3, 1100: 2, 700: 1 }}
                      className="-ml-4 flex w-auto"
                      columnClassName="pl-4"
                    >
                      {post.gallery.map((imgUrl, index) => (
                        <div key={index} className="relative mb-4">
                          <AntImage
                            src={imgUrl}
                            alt={t("galleryAlt", { title: post.title, index: index + 1 })}
                            className="w-full rounded-xl shadow-sm transition-transform duration-300 hover:scale-[1.02]"
                            style={{ objectFit: "cover", aspectRatio: "16/9" }}
                          />
                        </div>
                      ))}
                    </Masonry>
                  </div>
                )}
              </article>
          )}
          {post && <CommentSection postId={post.id} />}
        </div>
      </div>

      {/* Articles similaires */}
      {(loadingRelatedPosts || relatedPosts.length > 0) && (
        <section className="relative z-10 mt-16 bg-sunken px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <p className="eyebrow mb-6">{t("related")}</p>
            {loadingRelatedPosts ? (
              <Skeleton active paragraph={{ rows: 3 }} />
            ) : (
              <ul className="divide-y divide-line border-y border-line">
                {relatedPosts.map((relatedPost, i) => (
                  <li key={relatedPost.id}>
                    <Link
                      href={`/posts/${relatedPost.id}`}
                      className="group flex items-center gap-6 py-7 transition-colors"
                    >
                      <span className="font-serif text-2xl font-light italic text-accent/40">{String(i + 1).padStart(2, "0")}</span>
                      <span className="flex-1 font-serif text-2xl font-light text-ink transition-colors duration-500 group-hover:text-accent md:text-3xl">
                        {relatedPost.title}
                      </span>
                      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-line-strong text-ink-soft transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-ink-invert">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}
    </div>
  );
};

export default PostDetailPage;
