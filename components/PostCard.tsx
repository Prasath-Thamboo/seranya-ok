// seranyanext/components/PostCard.tsx

'use client';

import React from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { FiArrowRight } from 'react-icons/fi';
import { LotusMark } from '@/components/ui/Breath';
import { PostModel } from '@/lib/models/PostModels';
import Badge from '@/components/Badge';

interface PostCardProps {
  post: PostModel;
  isPrivileged?: boolean;
}

const PostCard: React.FC<PostCardProps> = ({ post, isPrivileged }) => {
  const t = useTranslations('postCard');
  const locale = useLocale();
  const isScheduled =
    isPrivileged && post.publishedAt && new Date(post.publishedAt) > new Date();

  return (
    <Link
      href={`/posts/${post.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line/70 bg-raised shadow-sm transition-all duration-500 ease-calm hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_30px_60px_-30px_rgba(43,36,29,0.25)]"
    >
      <div className="relative m-2 mb-0 h-52 overflow-hidden rounded-[1.4rem] bg-sunken">
        {post.headerImage ? (
          <Image
            src={post.headerImage}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 ease-calm group-hover:scale-[1.03]"
          />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-beige-soft via-sunken to-accent-soft">
            <span aria-hidden className="absolute -bottom-10 -right-6 font-serif text-[9rem] font-light italic leading-none text-accent/10">
              {post.title.charAt(0)}
            </span>
            <LotusMark className="h-10 w-20 text-accent/50 transition-transform duration-700 ease-calm group-hover:scale-110" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-7">
        {isScheduled && (
          <div className="mb-3">
            <Badge
              type={t('scheduledFor', {
                date: new Date(post.publishedAt as string).toLocaleDateString(
                  locale === 'en' ? 'en-GB' : 'fr-FR',
                ),
              })}
            />
          </div>
        )}
        <h2 className="mb-3 font-serif text-2xl font-normal leading-snug text-ink transition-colors duration-500 group-hover:text-accent">{post.title}</h2>
        <p className="mb-5 flex-1 text-sm leading-relaxed text-ink-soft line-clamp-3">
          {post.intro}
        </p>
        <span className="inline-flex items-center gap-1.5 text-sm font-sans text-accent transition-colors group-hover:text-accent-hover">
          {t('readArticle')}
          <FiArrowRight className="transition-transform duration-300 ease-calm group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
};

export default PostCard;
