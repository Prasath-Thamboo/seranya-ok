// seranyanext/components/Navbar.tsx

"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Link, usePathname } from "@/i18n/navigation";
import { getAccessToken, logoutUser } from "@/lib/queries/AuthQueries";
import { fetchCurrentUser } from "@/lib/queries/AuthQueries";
import { RegisterUserModel } from "@/lib/models/AuthModels";
import Badge from "@/components/Badge";
import { Dropdown, Menu } from "antd";
import { FiLogOut, FiMenu, FiX, FiLogIn, FiUserPlus } from "react-icons/fi";
import { FaChevronDown } from "react-icons/fa";
import { useNotification } from "@/components/notifications/NotificationProvider";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useTranslations } from "next-intl";
import React from "react";

export default function Navbar() {
  const t = useTranslations("nav");

  const UNIVERS_LINKS = [
    { href: "/tutoriels", label: t("tutorials") },
    { href: "/univers", label: t("universe") },
    { href: "/encyclopedie", label: t("encyclopedia") },
    { href: "/eveil", label: t("awakening") },
  ];

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<RegisterUserModel | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUniversOpen, setIsUniversOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const { addNotification } = useNotification();
  const pathname = usePathname();

  useEffect(() => {
    const token = getAccessToken();

    if (token) {
      fetchCurrentUser()
        .then((userData) => {
          setUser({ ...userData });
          setIsLoggedIn(true);
        })
        .catch(() => setIsLoggedIn(false));
    } else {
      setIsLoggedIn(false);
    }

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(totalHeight > 0 ? (scrollPosition / totalHeight) * 100 : 0);
      setScrolled(scrollPosition > 8);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMenuOpen]);

  const handleLogout = async () => {
    try {
      await logoutUser();
      window.location.href = "/";
    } catch (error) {
      addNotification("critical", t("logoutError"));
    }
  };

  const menuItems = (
    <Menu>
      <Menu.Item key="1">
        <Link href="/compte">{t("profile")}</Link>
      </Menu.Item>
      {(user?.role === "ADMIN" || user?.role === "EDITOR") && (
        <Menu.Item key="2">
          <Link href="/admin">{t("administration")}</Link>
        </Menu.Item>
      )}
      <Menu.Item key="3" onClick={handleLogout} danger>
        <div className="flex items-center space-x-2">
          <FiLogOut className="w-4 h-4" />
          <span>{t("logout")}</span>
        </div>
      </Menu.Item>
    </Menu>
  );

  const profileImageUrl =
    typeof user?.profileImage === "string" && user.profileImage
      ? user.profileImage
      : null;

  const universSubMenu = (
    <Menu>
      {UNIVERS_LINKS.map((l) => (
        <Menu.Item key={l.href}>
          <Link href={l.href}>{l.label}</Link>
        </Menu.Item>
      ))}
    </Menu>
  );

  // Pilule flottante claire, lisible sur n'importe quel fond (hero photo ou
  // page ivoire). Au scroll, elle se resserre et s'opacifie légèrement.
  const solid = scrolled || isMenuOpen;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname?.startsWith(`${href}/`);
  const universActive = UNIVERS_LINKS.some((l) => isActive(l.href));

  const linkClass = (active: boolean) =>
    `relative rounded-full px-4 py-2 text-[13px] font-medium tracking-wide transition-colors duration-300 ${
      active ? "bg-accent-soft text-accent" : "text-ink-soft hover:bg-sunken/70 hover:text-ink"
    }`;

  return (
    <nav className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border pl-3 pr-2 transition-all duration-500 ease-calm sm:pl-4 ${
          solid
            ? "h-14 border-line/80 bg-page/90 shadow-[0_12px_40px_-20px_rgba(43,36,29,0.35)] backdrop-blur-xl"
            : "h-16 border-white/40 bg-page/70 shadow-[0_8px_30px_-18px_rgba(43,36,29,0.3)] backdrop-blur-xl backdrop-saturate-150"
        }`}
      >
        {/* Logo : icône + nom en serif */}
        <Link href="/" className="flex flex-shrink-0 items-center" aria-label="Seranya">
          <Image src="/logos/brand/seranya-logo-horizontal.svg" alt="Seranya" width={141} height={36} unoptimized priority className="h-9 w-auto" />
        </Link>

        {/* Navigation desktop */}
        <div className="hidden items-center gap-1 lg:flex">
          <Link href="/" className={linkClass(isActive("/"))}>
            {t("home")}
          </Link>
          <Link href="/posts" className={linkClass(isActive("/posts"))}>
            {t("blog")}
          </Link>
          <Dropdown overlay={universSubMenu} trigger={["hover"]} placement="bottom">
            <button className={`${linkClass(universActive)} flex items-center gap-1.5`}>
              {t("universe")}
              <FaChevronDown className="h-2.5 w-2.5 opacity-60" />
            </button>
          </Dropdown>
          <Link href="/contact" className={linkClass(isActive("/contact"))}>
            {t("contact")}
          </Link>
          <Link href="/subscription" className={linkClass(isActive("/subscription"))}>
            {t("subscription")}
          </Link>
        </div>

        {/* Zone utilisateur desktop */}
        <div ref={userMenuRef} className="hidden items-center gap-2 lg:flex">
          <LanguageSwitcher solid />
          {isLoggedIn && user ? (
            <Dropdown overlay={menuItems} trigger={["click"]}>
              <button className="group flex items-center gap-2 rounded-full py-1 pl-1 pr-3 transition-colors hover:bg-sunken/70">
                {profileImageUrl ? (
                  <span className="relative h-9 w-9 overflow-hidden rounded-full ring-1 ring-line">
                    <Image src={profileImageUrl} alt="" fill sizes="36px" className="object-cover" />
                  </span>
                ) : (
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-sm font-serif text-ink-invert">
                    {user.pseudo.charAt(0).toUpperCase()}
                  </span>
                )}
                <span className="text-[13px] font-medium text-ink">{user.pseudo}</span>
                {user.role && <Badge role={user.role} />}
              </button>
            </Dropdown>
          ) : (
            <>
              <Link
                href="/auth/login"
                className="rounded-full px-4 py-2 text-[13px] font-medium text-ink-soft transition-colors hover:text-ink"
              >
                {t("login")}
              </Link>
              <Link
                href="/auth/register"
                className="rounded-full bg-accent px-5 py-2.5 text-[13px] font-medium text-ink-invert transition-colors duration-300 hover:bg-accent-hover"
              >
                {t("register")}
              </Link>
            </>
          )}
        </div>

        {/* Hamburger mobile */}
        <div className="z-50 lg:hidden">
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-ink-invert transition-colors hover:bg-accent-hover"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? t("closeMenu") : t("openMenu")}
          >
            {isMenuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Barre de progression de lecture */}
      <div className={`pointer-events-none fixed left-0 top-0 h-[2px] w-full ${isMenuOpen ? "hidden" : ""}`}>
        <div
          className="h-full bg-accent/60 transition-all duration-500 ease-calm"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Menu mobile */}
      {isMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-ink/30 backdrop-blur-sm z-[55]"
            onClick={() => setIsMenuOpen(false)}
          />

          <div className="fixed inset-y-0 right-0 h-full w-full bg-page z-[60] flex flex-col animate-slide-in-right">
            <div className="flex items-center justify-between px-5 py-4 border-b border-line">
              <Link href="/" onClick={() => setIsMenuOpen(false)}>
                <Image src="/logos/brand/seranya-logo-horizontal.svg" alt="Seranya" width={141} height={36} unoptimized className="h-9 w-auto" />
              </Link>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-line text-ink-soft hover:text-accent hover:border-accent transition-colors"
                aria-label={t("closeMenu")}
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            <nav className="menu-scroll flex-1 overflow-y-auto px-5 py-6">
              <ul className="space-y-1">
                <li>
                  <Link
                    href="/"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-2 py-4 px-2 font-serif text-2xl font-light text-ink hover:text-accent transition-colors duration-300 border-b border-line/70"
                  >
                    {t("home")}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/posts"
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-4 px-2 font-serif text-2xl font-light text-ink hover:text-accent transition-colors duration-300 border-b border-line/70"
                  >
                    {t("blog")}
                  </Link>
                </li>

                <li>
                  <button
                    onClick={() => setIsUniversOpen(!isUniversOpen)}
                    className="w-full flex items-center justify-between py-4 px-2 font-serif text-2xl font-light text-ink hover:text-accent transition-colors duration-300 border-b border-line/70"
                  >
                    {t("universe")}
                    <FaChevronDown className={`w-3 h-3 text-ink-muted transition-transform duration-200 ${isUniversOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isUniversOpen && (
                    <ul className="mt-1 ml-3 pl-3 border-l border-accent/30 space-y-0.5 mb-2">
                      {UNIVERS_LINKS.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setIsMenuOpen(false)}
                            className="flex items-center gap-2 py-2.5 px-2 font-sans text-sm text-ink-soft hover:text-accent transition-colors"
                          >
                            <span className="w-1 h-1 rounded-full bg-accent/60 flex-shrink-0" />
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>

                <li>
                  <Link
                    href="/contact"
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-4 px-2 font-serif text-2xl font-light text-ink hover:text-accent transition-colors duration-300 border-b border-line/70"
                  >
                    {t("contact")}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/subscription"
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-4 px-2 font-serif text-2xl font-light text-ink hover:text-accent transition-colors duration-300"
                  >
                    {t("subscription")}
                  </Link>
                </li>
                <li className="pt-3">
                  <LanguageSwitcher
                    variant="mobile"
                    onSwitch={() => setIsMenuOpen(false)}
                  />
                </li>
              </ul>
            </nav>

            <div className="px-5 py-5 border-t border-line">
              {isLoggedIn && user ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 px-1 mb-4">
                    {profileImageUrl ? (
                      <div className="relative w-10 h-10 rounded-full overflow-hidden ring-1 ring-line flex-shrink-0">
                        <Image src={profileImageUrl} alt="Avatar" layout="fill" objectFit="cover" className="rounded-full" />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-accent-soft flex items-center justify-center flex-shrink-0">
                        <span className="text-accent font-serif text-lg">{user.pseudo.charAt(0).toUpperCase()}</span>
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-ink font-sans text-sm truncate">{user.pseudo}</p>
                      {user.role && <Badge role={user.role} />}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Link
                      href="/compte"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex-1 text-center py-2.5 text-xs font-sans text-ink-soft border border-line rounded-full hover:border-accent hover:text-accent transition-all"
                    >
                      {t("profile")}
                    </Link>
                    {(user.role === "ADMIN" || user.role === "EDITOR") && (
                      <Link
                        href="/admin"
                        onClick={() => setIsMenuOpen(false)}
                        className="flex-1 text-center py-2.5 text-xs font-sans text-ink-soft border border-line rounded-full hover:border-accent hover:text-accent transition-all"
                      >
                        {t("adminShort")}
                      </Link>
                    )}
                  </div>

                  <button
                    onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                    className="w-full py-2.5 text-xs font-sans text-danger border border-danger/30 rounded-full hover:bg-danger/10 transition-all flex items-center justify-center gap-2"
                  >
                    <FiLogOut className="w-4 h-4" />
                    {t("logout")}
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <Link
                    href="/auth/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-sans text-ink-invert bg-accent hover:bg-accent-hover rounded-full transition-all"
                  >
                    <FiLogIn className="w-4 h-4" />
                    {t("login")}
                  </Link>
                  <Link
                    href="/auth/register"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-sans text-accent border border-accent/40 hover:bg-accent-soft rounded-full transition-all"
                  >
                    <FiUserPlus className="w-4 h-4" />
                    {t("register")}
                  </Link>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      <style jsx>{`
        @keyframes slide-in-right {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        /* Zone de liens du menu mobile : défilement conservé mais barre
           masquée — sinon la barre grise épaisse de Windows apparaît comme
           un "trait" le long du bord droit du menu. */
        .menu-scroll {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .menu-scroll::-webkit-scrollbar {
          width: 0;
          height: 0;
          display: none;
        }
      `}</style>
    </nav>
  );
}
