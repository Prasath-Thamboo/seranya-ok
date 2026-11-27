import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LuCheck, LuArrowRight, LuArrowUpRight, LuWind, LuBrain, LuActivity, LuLeaf, LuBookOpen, LuUsers, LuCompass, LuPlayCircle } from "react-icons/lu";
import { BreathRings, BreathGuide, RotatingSeal, LotusMark } from "@/components/ui/Breath";
import Reveal from "@/components/home/Reveal";
import StatsCounters from "@/components/home/StatsCounters";
import JoinCTA from "@/components/home/JoinCTA";
import PricingGate from "@/components/home/PricingGate";
import FooterCTA from "@/components/home/FooterCTA";
import { fetchUnits } from "@/lib/queries/UnitQueries";
import { fetchRandomBackground } from "@/lib/queries/RandomBackgroundQuery";
import { UnitModel } from "@/lib/models/UnitModels";
import { fetchPosts } from "@/lib/queries/PostQueries";
import { fetchPublishedTutorials } from "@/lib/queries/TutorialQueries";
import { fetchPublishedDefinitions } from "@/lib/queries/DefinitionQueries";

export const revalidate = 300;

const RECENT_MS = 30 * 24 * 60 * 60 * 1000;
// Le badge « Nouveau » ne s'affiche que pour une unité publiée il y a moins de 30 jours.
function isRecent(date: Date | string): boolean {
  return Date.now() - new Date(date).getTime() < RECENT_MS;
}

// Extrait la valeur d'un résultat allSettled ; en cas d'échec, journalise l'erreur
// (visible dans les logs Vercel) au lieu de l'avaler silencieusement.
function valueOrNull<T>(result: PromiseSettledResult<T>, label: string): T | null {
  if (result.status === "fulfilled") return result.value;
  const reason = result.reason as { message?: string; response?: { status?: number } };
  console.error(
    `[home] fetch "${label}" failed`,
    reason?.response?.status ?? "",
    reason?.message ?? reason,
  );
  return null;
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");

  const [fetchedUnits, fetchedPosts, fetchedTutorials, fetchedDefinitions, bgImage] =
    await Promise.allSettled([
      fetchUnits(),
      fetchPosts(locale),
      fetchPublishedTutorials(locale),
      fetchPublishedDefinitions(locale),
      fetchRandomBackground(),
    ]);

  const unitList = valueOrNull(fetchedUnits, "units");
  const units: UnitModel[] = unitList
    ? [...unitList]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 3)
    : [];

  // null = requête échouée : on ne montre jamais un compteur à 0 faute de données.
  const postCount = valueOrNull(fetchedPosts, "posts")?.length ?? null;
  const tutorialCount = valueOrNull(fetchedTutorials, "tutorials")?.length ?? null;
  const definitionCount = valueOrNull(fetchedDefinitions, "definitions")?.length ?? null;
  const hasStats = [postCount, tutorialCount, definitionCount].some((c) => (c ?? 0) > 0);

  const backgroundImage =
    valueOrNull(bgImage, "background") ?? "/images/backgrounds/placeholder.jpg";

  // Portes d'entrée statiques affichées si l'API des unités ne répond pas ou est vide.
  const fallbackDoors = [
    { key: "universe", href: "/univers", image: "/images/backgrounds/bouddhisme.jpg" },
    { key: "tutorials", href: "/tutoriels", image: "/images/backgrounds/yoga.jpg" },
    { key: "encyclopedia", href: "/encyclopedie", image: "/images/backgrounds/monk.jpg" },
  ] as const;

  const steps = [
    { key: "step1", href: "/univers", icon: <LuCompass className="h-5 w-5" /> },
    { key: "step2", href: "/tutoriels", icon: <LuPlayCircle className="h-5 w-5" /> },
    { key: "step3", href: "/encyclopedie", icon: <LuBookOpen className="h-5 w-5" /> },
  ] as const;

  const doors =
    units.length > 0
      ? units.map((unit, i) => ({
          key: unit.id,
          href: `/univers/units/${unit.id}`,
          image: unit.headerImage || "/images/backgrounds/placeholder.jpg",
          avatar: unit.profileImage || null,
          title: unit.title,
          desc: unit.subtitle,
          isNew: i === 0 && isRecent(unit.createdAt),
        }))
      : fallbackDoors.map((door) => ({
          key: door.key,
          href: door.href,
          image: door.image,
          avatar: null,
          title: t(`latest.fallback.${door.key}.title`),
          desc: t(`latest.fallback.${door.key}.desc`),
          isNew: false,
        }));

  return (
    <main className="overflow-hidden bg-page font-sans text-ink">

      {/* ══════════ HERO ══════════ */}
      <section className="relative flex min-h-[100svh] items-center pb-16 pt-32 lg:pt-28">
        {/* Lumière chaude diffuse */}
        <div aria-hidden className="pointer-events-none absolute -right-[20%] -top-[30%] h-[900px] w-[900px] rounded-full bg-beige/70 blur-[120px]" />
        <div aria-hidden className="pointer-events-none absolute -left-[15%] bottom-[-20%] h-[600px] w-[600px] rounded-full bg-accent-soft blur-[110px]" />

        <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-12 lg:gap-8">
          {/* Texte */}
          <div className="lg:col-span-7">
            <p className="eyebrow mb-8 animate-fade-up">{t("hero.eyebrow")}</p>
            <h1
              className="display text-[clamp(3.4rem,9vw,7.4rem)] leading-[0.92] animate-fade-up"
              style={{ animationDelay: "0.1s" }}
            >
              <span className="block">{t("hero.titleA")}</span>
              <em className="block pl-[0.6em]">{t("hero.titleB")}</em>
              <span className="block">{t("hero.titleC")}</span>
            </h1>
            <p
              className="mt-10 max-w-md text-lg leading-relaxed text-ink-soft animate-fade-up"
              style={{ animationDelay: "0.25s" }}
            >
              {t("hero.subtitle")}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3 animate-fade-up" style={{ animationDelay: "0.35s" }}>
              <Link href="/eveil" className="btn-primary">
                {t("hero.start")} <LuArrowRight className="h-4 w-4" />
              </Link>
              <JoinCTA />
            </div>
          </div>

          {/* Image en arche + cercle qui respire */}
          <div className="relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:max-w-none animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <BreathRings className="left-1/2 top-1/2 aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2" />
            <div className="arch relative aspect-[3/4] w-full shadow-[0_40px_80px_-40px_rgba(43,36,29,0.5)]">
              <Image
                src={backgroundImage}
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/40 via-transparent to-transparent" />
            </div>

            {/* Sceau rotatif */}
            <RotatingSeal
              text={t("hero.ring")}
              className="absolute -top-8 right-0 h-24 w-24 rounded-full bg-page text-accent shadow-md sm:-right-8 sm:-top-6 sm:h-32 sm:w-32"
            >
              <Image src="/logos/brand/seranya-icon-sage.svg" alt="" width={44} height={44} unoptimized className="h-11 w-11" />
            </RotatingSeal>

            {/* Guide de respiration */}
            <div className="absolute -bottom-6 -left-4 rounded-2xl border border-line/70 bg-page/90 px-5 py-4 shadow-lg backdrop-blur-md sm:-left-10">
              <BreathGuide
                inLabel={t("hero.breatheIn")}
                outLabel={t("hero.breatheOut")}
                hint={t("hero.breathHint")}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ COMMENT ÇA MARCHE ══════════ */}
      <Reveal className="relative px-6 py-28 md:py-36">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow mb-6">{t("how.eyebrow")}</p>
              <h2 className="title">{t("how.title")}</h2>
              <LotusMark className="mt-10 hidden h-8 w-16 text-accent/50 lg:block" />
            </div>
          </div>

          <ol className="lg:col-span-7 lg:col-start-6">
            {steps.map((step, i) => (
              <li key={step.key} className="border-t border-line last:border-b">
                <Link href={step.href} className="group grid grid-cols-[auto_1fr] items-start gap-5 py-10 sm:grid-cols-[auto_1fr_auto] md:gap-10">
                  <span
                    className="font-serif text-5xl font-light italic leading-none text-accent/40 transition-colors duration-500 group-hover:text-accent md:text-6xl"
                    style={{ fontVariationSettings: '"SOFT" 100, "opsz" 144' }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="mb-3 flex items-center gap-3 text-accent">
                      {step.icon}
                    </span>
                    <h3 className="mb-3 font-serif text-2xl font-normal text-ink transition-colors duration-500 group-hover:text-accent md:text-3xl">
                      {t(`how.${step.key}.title`)}
                    </h3>
                    <p className="max-w-md leading-relaxed text-ink-soft">{t(`how.${step.key}.desc`)}</p>
                  </span>
                  <span className="mt-2 hidden h-11 w-11 items-center justify-center rounded-full border sm:flex border-line text-ink-soft transition-all duration-500 ease-calm group-hover:border-accent group-hover:bg-accent group-hover:text-ink-invert">
                    <LuArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      {/* ══════════ STATS ══════════ */}
      {hasStats && (
        <Reveal className="px-6 pb-28 md:pb-36">
          <div className="mx-auto max-w-5xl text-center">
            <p className="eyebrow-center mb-6">{t("stats.eyebrow")}</p>
            <h2 className="title mb-14">{t("stats.title")}</h2>
            <StatsCounters
              initialPostCount={postCount}
              initialTutorialCount={tutorialCount}
              initialDefinitionCount={definitionCount}
            />
          </div>
        </Reveal>
      )}

      {/* ══════════ UNIVERS — portes en arche ══════════ */}
      <Reveal className="relative bg-sunken px-6 py-28 md:py-36">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="eyebrow mb-6">{t("latest.eyebrow")}</p>
              <h2 className="title mb-5">
                {units.length > 0 ? t("latest.title") : t("latest.fallback.title")}
              </h2>
              <p className="leading-relaxed text-ink-soft">
                {units.length > 0 ? t("latest.subtitle") : t("latest.fallback.subtitle")}
              </p>
            </div>
            <Link href="/univers" className="btn-ghost flex-shrink-0">
              {t("latest.seeAll")} <LuArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3 md:gap-8">
            {doors.map((door, i) => (
              <Link
                key={door.key}
                href={door.href}
                className={`group block ${i === 1 ? "md:mt-16" : ""} ${i === 2 ? "sm:col-span-2 sm:mx-auto sm:w-1/2 md:col-span-1 md:w-auto" : ""}`}
              >
                <div className="arch relative aspect-[3/4] w-full bg-beige shadow-[0_30px_60px_-35px_rgba(43,36,29,0.55)]">
                  <Image
                    src={door.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-[1.4s] ease-calm group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-forest/5 to-transparent transition-opacity duration-700 group-hover:opacity-80" />
                  {door.isNew && (
                    <span className="absolute left-1/2 top-8 -translate-x-1/2 rounded-full bg-page/90 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-accent backdrop-blur">
                      {t("latest.new")}
                    </span>
                  )}
                  {door.avatar && (
                    <Image
                      src={door.avatar}
                      alt=""
                      width={56}
                      height={56}
                      className="absolute bottom-6 left-1/2 h-14 w-14 -translate-x-1/2 rounded-full object-cover ring-2 ring-page/70"
                    />
                  )}
                </div>
                <div className="px-2 pt-6 text-center">
                  <h3 className="font-serif text-2xl font-normal text-ink transition-colors duration-500 group-hover:text-accent">
                    {door.title}
                  </h3>
                  {door.desc && (
                    <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-ink-soft line-clamp-2">{door.desc}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Reveal>

      {/* ══════════ ENGAGEMENTS — bandeau vert profond ══════════ */}
      <Reveal className="relative overflow-hidden bg-forest px-6 py-28 text-page md:py-36">
        <BreathRings tone="light" className="-right-40 top-1/2 h-[640px] w-[640px] -translate-y-1/2" />
        <div className="relative mx-auto max-w-6xl">
          <p className="eyebrow mb-6 !text-beige">{t("commitment.eyebrow")}</p>
          <h2
            className="max-w-2xl font-serif text-4xl font-light leading-[1.08] tracking-[-0.015em] text-page md:text-6xl"
            style={{ fontVariationSettings: '"SOFT" 100, "opsz" 144' }}
          >
            {t("commitment.title")}
          </h2>

          <div className="mt-20 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
            {[
              { k: "serenity", icon: <LuLeaf className="h-5 w-5" />, href: "/univers" },
              { k: "knowledge", icon: <LuBookOpen className="h-5 w-5" />, href: "/encyclopedie" },
              { k: "community", icon: <LuUsers className="h-5 w-5" />, href: "/contact" },
            ].map((f) => (
              <Link key={f.k} href={f.href} className="group border-t border-forest-line pt-8">
                <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-forest-line text-beige transition-all duration-500 group-hover:border-beige group-hover:bg-beige group-hover:text-forest">
                  {f.icon}
                </span>
                <h3 className="mb-3 font-serif text-2xl font-normal text-page">{t(`commitment.${f.k}.title`)}</h3>
                <p className="max-w-xs text-sm leading-relaxed text-page/70">{t(`commitment.${f.k}.desc`)}</p>
              </Link>
            ))}
          </div>
        </div>
      </Reveal>

      {/* ══════════ ÉVEIL — corps, esprit, souffle ══════════ */}
      <Reveal className="relative px-6 py-28 md:py-36">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-20 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-6">{t("awakening.eyebrow")}</p>
            <h2 className="display mb-8 text-6xl leading-none md:text-8xl">
              <em>{t("awakening.title")}</em>
            </h2>
            <p className="mb-10 max-w-md text-lg leading-relaxed text-ink-soft">{t("awakening.desc")}</p>
            <Link href="/eveil" className="btn-primary">
              {t("awakening.cta")} <LuArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Trois cercles qui se recoupent */}
          <div className="relative mx-auto aspect-square w-full max-w-[460px]">
            {[
              { label: t("awakening.body"), icon: <LuActivity className="h-5 w-5" />, pos: "left-0 top-0", bg: "bg-accent/20" },
              { label: t("awakening.mind"), icon: <LuBrain className="h-5 w-5" />, pos: "right-0 top-0", bg: "bg-beige-deep/50" },
              { label: t("awakening.breath"), icon: <LuWind className="h-5 w-5" />, pos: "bottom-0 left-1/2 -translate-x-1/2", bg: "bg-accent-soft" },
            ].map((c, i) => (
              <div
                key={c.label}
                className={`absolute ${c.pos} flex h-[62%] w-[62%] items-center justify-center rounded-full border border-accent/20 ${c.bg} mix-blend-multiply`}
              >
                <div
                  className={`flex flex-col items-center gap-2 text-center ${
                    i === 0 ? "-translate-x-[18%] -translate-y-[10%]" : i === 1 ? "translate-x-[18%] -translate-y-[10%]" : "translate-y-[22%]"
                  }`}
                >
                  <span className="text-accent">{c.icon}</span>
                  <span className="font-serif text-lg italic text-ink md:text-xl">{c.label}</span>
                </div>
              </div>
            ))}
            <div className="absolute left-1/2 top-[45%] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent animate-breath" />
          </div>
        </div>
      </Reveal>

      {/* ══════════ TARIFICATION ══════════ */}
      <PricingGate>
        <Reveal className="bg-sunken px-6 py-28 md:py-36">
          <div className="mx-auto max-w-5xl">
            <div className="mb-14 text-center">
              <p className="eyebrow-center mb-6">{t("pricing.eyebrow")}</p>
              <h2 className="title">{t("pricing.title")}</h2>
            </div>

            <div className="grid overflow-hidden rounded-[2rem] border border-line bg-raised shadow-[0_40px_80px_-50px_rgba(43,36,29,0.45)] md:grid-cols-5">
              <div className="p-10 md:col-span-3 md:p-14">
                <h3 className="mb-3 font-serif text-3xl font-normal text-ink">{t("pricing.planName")}</h3>
                <p className="mb-10 max-w-sm leading-relaxed text-ink-soft">{t("pricing.planDesc")}</p>
                <ul className="space-y-4">
                  {[t("pricing.feature1"), t("pricing.feature2"), t("pricing.feature3")].map((f) => (
                    <li key={f} className="flex items-center gap-4 text-ink-soft">
                      <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                        <LuCheck className="h-3.5 w-3.5" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative flex flex-col items-center justify-center overflow-hidden bg-forest p-10 text-center text-page md:col-span-2 md:p-14">
                <span className="relative mb-3 text-[11px] font-medium uppercase tracking-[0.28em] text-page/60">
                  {t("pricing.perMonthLabel")}
                </span>
                <div className="relative mb-10 flex items-baseline gap-1">
                  <span
                    className="font-serif text-8xl font-light leading-none text-page"
                    style={{ fontVariationSettings: '"SOFT" 100, "opsz" 144' }}
                  >
                    {t("pricing.price")}
                  </span>
                  <span className="text-page/60">{t("pricing.perMonth")}</span>
                </div>
                <Link href="/subscription" className="btn-light relative w-full">
                  {t("pricing.cta")} <LuArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </PricingGate>

      {/* ══════════ CTA FINAL ══════════ */}
      <Reveal className="relative overflow-hidden px-6 py-32 md:py-44">
        <BreathRings className="left-1/2 top-1/2 h-[min(720px,120vw)] w-[min(720px,120vw)] -translate-x-1/2 -translate-y-1/2" />
        <FooterCTA />
      </Reveal>
    </main>
  );
}
