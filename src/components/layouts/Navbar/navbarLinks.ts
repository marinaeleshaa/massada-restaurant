export type NavbarLinkLabel =
  | "home"
  | "menu"
  | "about"
  | "contact"
  | "dashboard";

export type NavbarLink = {
  labelKey: NavbarLinkLabel;
  href: string;
  permission?: string;
};

export const navbarLinks: NavbarLink[] = [
  { labelKey: "home", href: "/" },
  { labelKey: "menu", href: "/menu" },
  { labelKey: "about", href: "/about" },
  { labelKey: "contact", href: "/contact" },
  { labelKey: "dashboard", href: "/dashboard", permission: "dashboard.view" },
];
