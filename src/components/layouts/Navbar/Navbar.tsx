"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useNavbarLinks } from "./useNavbarLinks";
import { NavbarLink } from "@/components/layouts/Navbar/navbarLinks";
import Button from "@/components/ui/button/Button";
import {
  IconHeart,
  IconMenu2,
  IconSearch,
  IconShoppingCart,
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



const Navbar = () => {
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
    <header className={`fixed left-0 right-0 top-0 z-(--z-sticky) ${isScrolled ? "backdrop-blur-3xl" : ""}`}>
      <nav
        aria-label="Primary"
        className="mx-auto grid h-14 w-full max-w-[85%] grid-cols-[1fr_auto] items-center gap-4  md:grid-cols-[1fr_auto_1fr]  "
      >
        <Link
          href="/"
          className="justify-self-start flex items-center gap-2"
          aria-label="Massada Restaurant home"
        >
          <Image
            src="/logo.png"
            alt="Massada Restaurant"
            width={128}
            height={128}
            className="h-16 w-auto"
          />
          <p className="text-body-lg font-medium tracking-label text-background uppercase">Massada</p>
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
                    "text-label font-medium tracking-label transition-all duration-(--duration-slow) ease-standard",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus hover:tracking-widest",
                    active
                      ? "text-accent"
                      : "text-background hover:text-background-secondary",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-self-end gap-1">
          <Button
            variant="icon-link"
            intent="cream"
            size="sm"
            aria-label="Search"
            className=""
          >
            <IconSearch size={18} />
          </Button>

          {isLoggedIn ? (
            <>
              <Button
                variant="icon-link"
                intent="cream"
                size="sm"
                aria-label="Favorites"
              >
                <IconHeart size={18} />
              </Button>
              <Button
                variant="icon-link"
                intent="cream"
                size="sm"
                aria-label="Account"
              >
                <IconUser size={18} />
              </Button>
              <Button
                variant="icon-link"
                intent="cream"
                size="sm"
                aria-label="Cart"
              >
                <IconShoppingCart size={18} />
              </Button>
            </>
          ) : (
            <Button
              variant="solid"
              intent="cream"
              size="sm"
              onClick={() => setIsLoggedIn(true)}
            >
              Login
            </Button>
          )}

          <div className="md:hidden">
            <Button
              variant="icon-link"
              intent="cream"
              size="sm"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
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
          className="flex flex-col gap-1 border-t border-border px-4 py-3 md:hidden"
        >
          {links.map((link: NavbarLink) => {
            const active = isActivePath(pathname, link.href);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "block rounded-md px-3 py-2 text-label font-medium tracking-label",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
                    active
                      ? "bg-accent-active text-accent-foreground"
                      : "text-foreground hover:bg-background-secondary",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : null}
    </header>
  );
};

export default Navbar;
