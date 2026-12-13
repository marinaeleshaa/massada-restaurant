import Image from "next/image";
import { Link } from "@/i18n/navigation";
import Button from "@/components/ui/button/Button";
import { getTranslations } from "next-intl/server";

const HeroSection = async () => {
  const t = await getTranslations("homePage.heroSection");
  return (
    <section className="relative grid h-[72vh] w-full self-stretch md:h-[80vh] md:grid-cols-2">
      <div className="absolute inset-0">
        <Image
          src="/Hero2.jpeg"
          alt="Grilled kebabs, shawarma, and pizza at Massada Restaurant"
          className="object-cover"
          fill
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-r from-primary/80 via-primary/45 to-transparent mask-[linear-gradient(to_bottom,black_0%,black_50%,transparent_100%)]"
        />
      </div>

      <div className="relative z-10 flex flex-col items-start justify-center gap-2 mx-auto">
        <p className="text-label font-medium tracking-label text-accent uppercase">
          {t("subtitle")}
        </p>
        <h1 className="max-w-md  text-background!">{t("title")}</h1>
        <p className="max-w-sm text-body-lg text-background-secondary">
          {t("description")}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/menu">
            <Button variant="solid" intent="cream" size="md">
              {t("button")}
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline" intent="accent" size="md">
              {t("contactButton")}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
