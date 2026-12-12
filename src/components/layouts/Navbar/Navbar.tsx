"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { useNavbarLinks } from "./useNavbarLinks";
import { NavbarLink } from "@/components/layouts/Navbar/navbarLinks";
import Button from "@/components/ui/button/Button";


function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
    >
      {children}
    </svg>
  );
}

function SearchIcon() {
  return (
    <Icon>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16.5 20 20.5" />
    </Icon>
  );
}

function FavoriteIcon() {
  return (
    <Icon>
      <path d="M12 20s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 8.2a3.8 3.8 0 0 1 7 2.6C19 15.6 12 20 12 20Z" />
    </Icon>
  );
}

function AccountIcon() {
  return (
    <Icon>
      <circle cx="12" cy="8.5" r="3.2" />
      <path d="M5.5 19.2c1.4-3 3.7-4.5 6.5-4.5s5.1 1.5 6.5 4.5" />
    </Icon>
  );
}

function CartIcon() {
  return (
    <Icon>
      <path d="M4 5h1.6l1.2 9.2h10.6L19 8H7" />
      <circle cx="9.2" cy="19" r="1.2" />
      <circle cx="16.2" cy="19" r="1.2" />
    </Icon>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <Icon>
      {open ? (
        <path d="M6 6 18 18M18 6 6 18" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </Icon>
  );
}

const Navbar = () => {
  const pathname = usePathname();
  const links = useNavbarLinks();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

 

  return (
    <header className="sticky top-0 z-(--z-sticky)  ">
      <nav
        aria-label="Primary"
        className="mx-auto grid h-14 w-full max-w-[85%] grid-cols-[1fr_auto] items-center gap-4  md:grid-cols-[1fr_auto_1fr]  "
      >
        <Link href="/" className="justify-self-start" aria-label="Massada Restaurant home">
          <Image
            src="/logo.svg"
            alt="Massada Restaurant"
            width={128}
            height={30}
            unoptimized
            className="h-8 w-auto"
          />
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {links.map((link:NavbarLink) => {
            const active = isActivePath(pathname, link.href);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "text-label font-medium tracking-label transition-all duration-(--duration-slow) ease-standard",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus hover:tracking-widest",
                    active ? "text-primary" : "text-foreground hover:text-primary",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-self-end gap-1">
          <Button variant="ghost" intent="neutral" size="sm" aria-label="Search" className="btn-icon">
            <SearchIcon />
          </Button>

          {isLoggedIn ? (
            <>
              <Button variant="ghost" intent="neutral" size="sm" aria-label="Favorites" className="btn-icon">
                <FavoriteIcon />
              </Button>
              <Button variant="ghost" intent="neutral" size="sm" aria-label="Account" className="btn-icon">
                <AccountIcon />
              </Button>
              <Button variant="ghost" intent="neutral" size="sm" aria-label="Cart" className="btn-icon">
                <CartIcon />
              </Button>
            </>
          ) : (
            <Button
              variant="solid"
              intent="primary"
              size="sm"
              onClick={() => setIsLoggedIn(true)}
            >
              Login
            </Button>
          )}

          <div className="md:hidden">
            <Button
              variant="ghost"
              intent="neutral"
              size="sm"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="navbar-menu"
              className="btn-icon"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <MenuIcon open={menuOpen} />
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
