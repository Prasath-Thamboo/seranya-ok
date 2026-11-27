"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LuBookOpen, LuSparkles, LuLibrary } from "react-icons/lu";
import Counter from "@/components/home/Counter";
import { fetchPosts } from "@/lib/queries/PostQueries";
import { fetchPublishedTutorials } from "@/lib/queries/TutorialQueries";
import { fetchPublishedDefinitions } from "@/lib/queries/DefinitionQueries";
import { getAccessToken } from "@/lib/queries/AuthQueries";

interface StatsCountersProps {
  // null = donnée indisponible (requête échouée) : le compteur n'est pas affiché.
  initialPostCount: number | null;
  initialTutorialCount: number | null;
  initialDefinitionCount: number | null;
}

export default function StatsCounters({
  initialPostCount,
  initialTutorialCount,
  initialDefinitionCount,
}: StatsCountersProps) {
  const [postCount, setPostCount] = useState(initialPostCount);
  const [tutorialCount, setTutorialCount] = useState(initialTutorialCount);
  const [definitionCount, setDefinitionCount] = useState(initialDefinitionCount);
  const t = useTranslations("home.stats");

  useEffect(() => {
    // Le rendu serveur (ISR, page partagée entre visiteurs) ne peut renvoyer que les
    // chiffres publics. Si l'utilisateur est connecté (EDITOR/ADMIN incluant les
    // brouillons/programmés), on recharge les compteurs ici avec son token.
    if (!getAccessToken()) return;

    Promise.allSettled([
      fetchPosts(),
      fetchPublishedTutorials(),
      fetchPublishedDefinitions(),
    ]).then(([posts, tutorials, definitions]) => {
      if (posts.status === "fulfilled") setPostCount(posts.value.length);
      if (tutorials.status === "fulfilled") setTutorialCount(tutorials.value.length);
      if (definitions.status === "fulfilled") setDefinitionCount(definitions.value.length);
    });
  }, []);

  const allStats = [
    { icon: <LuBookOpen className="h-3.5 w-3.5" />, label: t("posts"), value: postCount, href: "/posts" },
    { icon: <LuSparkles className="h-3.5 w-3.5" />, label: t("tutorials"), value: tutorialCount, href: "/tutoriels" },
    { icon: <LuLibrary className="h-3.5 w-3.5" />, label: t("definitions"), value: definitionCount, href: "/encyclopedie" },
  ];
  // Jamais de compteur à 0 ou indisponible : ça donne l'impression d'un site vide.
  const stats = allStats.filter((s) => (s.value ?? 0) > 0);
  if (stats.length === 0) return null;

  return (
    <div className="grid grid-cols-1 divide-y divide-line sm:grid-flow-col sm:auto-cols-fr sm:divide-x sm:divide-y-0">
      {stats.map((stat) => (
        <Link
          key={stat.label}
          href={stat.href}
          className="group flex flex-col items-center gap-2 px-6 py-8 text-center sm:py-4"
        >
          <span
            className="font-serif text-6xl font-light tracking-tight text-ink transition-colors duration-500 group-hover:text-accent md:text-7xl"
            style={{ fontVariationSettings: '"SOFT" 100, "opsz" 144' }}
          >
            <Counter value={stat.value ?? 0} />
          </span>
          <span className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-ink-muted">
            <span className="text-accent">{stat.icon}</span>
            {stat.label}
          </span>
        </Link>
      ))}
    </div>
  );
}
