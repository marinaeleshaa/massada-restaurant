"use client";

import Image from "next/image";
import { Link, usePathname } from "@/i18n/navigation";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useNavbarLinks } from "./useNavbarLinks";
import {
  NavbarLink,
  NavbarLinkLabel,
} from "@/components/layouts/Navbar/navbarLinks";
import Button from "@/components/ui/button/Button";
import LanguageSwitcher from "@/components/layouts/LanguageSwitcher";
import {
  IconHeart,
  IconHome,
  IconInfoCircle,
  IconLayoutDashboard,
  IconLogin,
  IconLogout,
  IconMenu2,
  IconPhone,
  IconShoppingCart,
  IconToolsKitchen2,
  IconUser,
} from "@tabler/icons-react";

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

const navbarLinkIcons = {
  home: IconHome,
  menu: IconToolsKitchen2,
  about: IconInfoCircle,
  contact: IconPhone,
  dashboard: IconLayoutDashboard,
} satisfies Record<NavbarLinkLabel, typeof IconHome>;

const Navbar = () => {
  const t = useTranslations("navbar");
  const pathname = usePathname();
  const links = useNavbarLinks();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-(--z-sticky) ${isScrolled ? "bg-espresso/70 backdrop-blur-3xl" : ""}`}
    >
      <nav
        aria-label={t("primary")}
        className="mx-auto grid h-14 w-full max-w-[85%] grid-cols-[1fr_auto] items-center gap-4  md:grid-cols-[1fr_auto_1fr]  "
      >
        <Link
          href="/"
          className="justify-self-start flex items-center gap-2"
          aria-label={t("homeLink")}
        >
          <Image
            src="/logo.png"
            alt={t("brand")}
            width={128}
            height={128}
            className="h-16 w-auto"
          />
          <p className="text-body-lg font-medium tracking-label text-background uppercase">
            {t("brand")}
          </p>
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {links.map((link: NavbarLink) => {
            const active = isActivePath(pathname, link.href);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "text-label font-medium tracking-label transition-all duration-(--duration-slow) ease-standard relative",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus hover:tracking-widest",
                    active
                      ? "text-background before:content-[''] before:absolute before:-bottom-1 before:left-0 before:w-full before:h-[1px] before:bg-background"
                      : "text-background hover:text-background-secondary",
                  )}
                >
                  {t(link.labelKey)}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-self-end gap-4">
          <LanguageSwitcher />

          {isLoggedIn ? (
            <div className="flex items-center">
              <Button
                variant="icon-link"
                intent="cream"
                size="sm"
                className="hidden! md:block!"
                aria-label={t("favorites")}
              >
                <IconHeart size={18} />
              </Button>
              <Button
                variant="icon-link"
                intent="cream"
                size="sm"
                className="hidden! md:block!"
                aria-label={t("account")}
              >
                <IconUser size={18} />
              </Button>
              <Button
                variant="icon-link"
                intent="cream"
                size="sm"
                className="hidden! md:block!"
                aria-label={t("cart")}
              >
                <IconShoppingCart size={18} />
              </Button>
            </div>
          ) : (
            <Button
              variant="solid"
              intent="cream"
              size="sm"
              onClick={() => setIsLoggedIn(true)}
              className="hidden! md:block!"
            >
              {t("login")}
            </Button>
          )}

          <div className="md:hidden">
            <Button
              variant="icon-link"
              intent="cream"
              size="sm"
              aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
              aria-expanded={menuOpen}
              aria-controls="navbar-menu"
              className="btn-icon"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <IconMenu2 size={18} />
            </Button>
          </div>
        </div>
      </nav>

      {menuOpen ? (
        <ul
          id="navbar-menu"
          className="flex flex-col gap-1 border-t border-border bg-background px-4 py-3 md:hidden"
        >
          {links.map((link: NavbarLink) => {
            const active = isActivePath(pathname, link.href);
            const Icon = navbarLinkIcons[link.labelKey];

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "flex items-center gap-2 rounded-md px-3 py-2 text-label font-medium tracking-label",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
                    active
                      ? "bg-primary text-background"
                      : "text-foreground hover:bg-background-secondary",
                  )}
                  onClick={() => setMenuOpen(false)}
                >
                  <Icon size={18} aria-hidden="true" />
                  {t(link.labelKey)}
                </Link>
              </li>
            );
          })}

          {isLoggedIn ? (
            <div className="flex flex-col gap-1 border-t border-border pt-2">
              <li>
                <button
                  type="button"
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-label font-medium tracking-label text-foreground hover:bg-background-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus cursor-pointer"
                  onClick={() => setMenuOpen(false)}
                >
                  <IconHeart size={18} />
                  {t("favorites")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-label font-medium tracking-label text-foreground hover:bg-background-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus cursor-pointer"
                  onClick={() => setMenuOpen(false)}
                >
                  <IconUser size={18} />
                  {t("account")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-label font-medium tracking-label text-foreground hover:bg-background-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus cursor-pointer"
                  onClick={() => setMenuOpen(false)}
                >
                  <IconShoppingCart size={18} />
                  {t("cart")}
                </button>
              </li>

              <li>
                <div className="border-t border-border pt-2">
                  <button
                    type="button"
                    className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-label font-medium tracking-label text-foreground hover:bg-background-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus cursor-pointer "
                    onClick={() => {
                      setIsLoggedIn(false);
                      setMenuOpen(false);
                    }}
                  >
                    <IconLogout size={18} />
                    {t("logout")}
                  </button>
                </div>
              </li>
            </div>
          ) : (
            <li>
              <button
                type="button"
                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-label font-medium tracking-label text-foreground hover:bg-background-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus cursor-pointer"
                onClick={() => {
                  setIsLoggedIn(true);
                  setMenuOpen(false);
                }}
              >
                <IconLogin size={18} />
                {t("login")}
              </button>
            </li>
          )}
        </ul>
      ) : null}
    </header>
  );
};

export default Navbar;
