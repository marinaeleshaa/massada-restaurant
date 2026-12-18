import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useNavbarLinks } from "@/components/layouts/Navbar/useNavbarLinks";
import { NavbarLink } from "@/components/layouts/Navbar/navbarLinks";
import SectionDivider from "@/components/ui/section-divider/SectionDivider";
import { IconLeaf } from "@tabler/icons-react";

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "TikTok", href: "https://tiktok.com" },
] as const;

const COPYRIGHT_YEAR = 2026;

const Footer = () => {
  const tNavbar = useTranslations("navbar");
  const tFooter = useTranslations("footer");
  const links = useNavbarLinks();

  return (
    <footer className="w-full font-serif">
      <SectionDivider direction="up" intent="neutral" />
      <div className="bg-espresso text-background">
        <div className="mx-auto w-full max-w-[90%] pt-12 pb-8 sm:max-w-[85%] md:pt-16 md:pb-10">
          {/* 4-Column Editorial Grid */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {/* Brand & Tagline */}
            <div className="flex flex-col items-start justify-center gap-2">
              <Link
                href="/"
                className="flex items-center gap-3"
                aria-label={tNavbar("homeLink")}
              >
                <Image
                  src="/logo.png"
                  alt={tNavbar("brand")}
                  width={128}
                  height={128}
                  className="h-12 w-auto sm:h-14 md:h-16"
                />
                <span className="font-serif text-3xl font-normal tracking-wide text-background uppercase sm:text-4xl xl:text-5xl">
                  {tNavbar("brand")}
                </span>
              </Link>
              <p className="flex items-center gap-2 font-serif italic text-base text-background/80 sm:text-lg md:text-xl">
                <span>{tFooter("tagline")}</span>
                <IconLeaf
                  size={18}
                  className="shrink-0 text-terracotta"
                  aria-hidden="true"
                />
              </p>
            </div>

            {/* 01 / Navigation */}
            <div className="flex flex-col justify-between gap-8">
              <div>
                <p className="mb-5 border-b border-accent/60 pb-2.5 font-serif text-sm font-normal tracking-widest text-background uppercase sm:text-base">
                  {tFooter("navigationHeading")}
                </p>
                <nav aria-label={tFooter("navigationHeading")}>
                  <ul className="flex flex-col gap-2.5">
                    {links.map((link: NavbarLink) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-base text-background/90 transition-colors duration-(--duration-base) ease-standard hover:text-accent sm:text-lg"
                        >
                          {tNavbar(link.labelKey)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>

            {/* 02 / Address & Hours */}
            <div className="flex flex-col justify-between gap-8">
              <div>
                <p className="mb-5 border-b border-accent/60 pb-2.5 font-serif text-sm font-normal tracking-widest text-background uppercase sm:text-base">
                  {tFooter("addressHoursHeading")}
                </p>
                <address className="flex flex-col gap-2.5 not-italic text-base text-background/90 sm:text-lg">
                  <p>{tFooter("address")}</p>
                  <p>{tFooter("hoursOpen")}</p>
                  <p>{tFooter("hoursClosed")}</p>
                </address>
              </div>
            </div>

            {/* 03 / Connect */}
            <div className="flex flex-col justify-between gap-8">
              <div>
                <p className="mb-5 border-b border-accent/60 pb-2.5 font-serif text-sm font-normal tracking-widest text-background uppercase sm:text-base">
                  {tFooter("connectHeading")}
                </p>
                <div className="flex flex-col gap-2.5 text-base text-background/90 sm:text-lg">
                  <a
                    href={`tel:${tFooter("phone").replace(/\s+/g, "")}`}
                    className="w-fit transition-colors duration-(--duration-base) ease-standard hover:text-accent"
                  >
                    {tFooter("phone")}
                  </a>
                  <a
                    href={`mailto:${tFooter("email")}`}
                    className="w-fit break-all transition-colors duration-(--duration-base) ease-standard hover:text-accent sm:break-normal"
                  >
                    {tFooter("email")}
                  </a>
                  <p className="flex flex-wrap items-center">
                    {socialLinks.map((social, index) => (
                      <span key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors duration-(--duration-base) ease-standard hover:text-accent"
                        >
                          {social.label}
                        </a>
                        {index < socialLinks.length - 1 ? ",\u00A0" : ""}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-10 grid grid-cols-1 items-center justify-center gap-4 border-t border-accent/50 pt-6 text-sm text-background/70 sm:mt-12 sm:text-base md:grid-cols-3">
            <p className="text-center md:text-left">{tFooter("copyright", { year: COPYRIGHT_YEAR })}</p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-accent/85 md:justify-center">
              <Link
                href="/privacy-policy"
                className="transition-colors duration-(--duration-base) ease-standard hover:text-background"
              >
                {tFooter("privacyPolicy")}
              </Link>
              <Link
                href="/terms-and-conditions"
                className="transition-colors duration-(--duration-base) ease-standard hover:text-background"
              >
                {tFooter("termsAndConditions")}
              </Link>
            </div>
            <p className="text-center md:text-right">{tFooter("credit")}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
