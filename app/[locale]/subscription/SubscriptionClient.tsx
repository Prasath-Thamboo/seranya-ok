"use client";

import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Pricing } from '@/components/Pricing';
import PageHero from '@/components/ui/PageHero';
import { fetchRandomBackground } from "@/lib/queries/RandomBackgroundQuery";

export default function SubscriptionPage() {
  const t = useTranslations('subscription');
  const [backgroundImage, setBackgroundImage] = useState<string>('');

  const stats = [
    { value: '5€', label: t('statMonthly') },
    { value: '∞', label: t('statUnlimited') },
    { value: '0', label: t('statCommitment') },
  ];

  useEffect(() => {
    fetchRandomBackground().then(setBackgroundImage).catch(() => {});
  }, []);

  return (
    <main className="bg-page font-sans text-ink">
      {/* ── HERO ── */}
      <PageHero
        eyebrow={t('badge')}
        title={t('title')}
        titleItalic={t('titleItalic')}
        subtitle={t('subtitle')}
        image={backgroundImage || null}
      >
        <div className="flex flex-wrap items-center gap-x-10 gap-y-6">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-serif text-5xl font-light text-ink" style={{ fontVariationSettings: '"SOFT" 100, "opsz" 144' }}>
                {s.value}
              </p>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.24em] text-ink-muted">{s.label}</p>
            </div>
          ))}
          <a href="#plans" className="btn-primary">
            {t('viewPlans')}
          </a>
        </div>
      </PageHero>

      {/* ── PLANS + BÉNÉFICES ── */}
      <section id="plans">
        <Pricing />
      </section>
    </main>
  );
}
