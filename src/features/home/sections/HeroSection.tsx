import Image from "next/image";
import { Link } from "@/i18n/navigation";
import Button from "@/components/ui/button/Button";
import { getTranslations } from "next-intl/server";

const HeroSection = async () => {
  const t = await getTranslations("homePage.heroSection");
  return (
    <section className="relative  h-[60vh] w-full self-stretch lg:h-[70vh] ">
      <div className="grid grid-cols-1 md:grid-cols-2 w-[85%] mx-auto h-full">
        <div className="absolute inset-0">
          <Image
            src="/small-hero.png"
            alt="Grilled kebabs, shawarma, and pizza at Massada Restaurant"
            className="object-cover w-full h-full md:hidden "
            fill
          />
          <Image
            src="/hero3.png"
            alt="Grilled kebabs, shawarma, and pizza at Massada Restaurant"
            className="object-cover w-full h-full hidden md:block"
            fill
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-espresso via-transparent to-transparent "
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-espresso/70 md:bg-espresso/40 "
          />
        </div>

        <div className="relative z-10 mx-auto flex w-full flex-col items-center justify-center gap-2  text-center sm:gap-3 md:items-start  md:text-left ">
          <p className="text-caption font-medium tracking-label text-accent uppercase sm:text-label">
            {t("subtitle")}
          </p>
          <h1 className="max-w-xs text-background! sm:max-w-md">
            {t("title")}
          </h1>
          <p className="max-w-xs text-body text-background-secondary sm:max-w-sm md:text-body-lg">
            {t("description")}
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <Link href="/menu">
              <Button variant="solid" intent="primary" size="md">
                {t("button")}
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" intent="cream" size="md">
                {t("contactButton")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
