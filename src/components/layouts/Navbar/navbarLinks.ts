export type NavbarLink = {
  label: string;
  href: string;
  permission?: string;
};

export const navbarLinks: NavbarLink[] = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Dashboard", href: "/dashboard", permission: "dashboard.view" },
];
