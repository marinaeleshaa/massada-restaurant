import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { IconArrowRight } from "@tabler/icons-react";
import { Link } from "@/i18n/navigation";
import Button from "@/components/ui/button/Button";

const CtaSection = async () => {
  const t = await getTranslations("homePage.ctaSection");

  return (
    <section className="mx-auto w-full max-w-[85%] py-10 md:py-14 ">
      <div className="relative flex flex-col lg:block">
        {/* Image with top/bottom accent rules */}
        <div className="w-full border-y-2 border-accent py-2 lg:w-[62%]">
          <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[18/10]">
            <Image
              src="/cta.jpeg"
              alt={t("title")}
              fill
              sizes="(max-width: 1024px) 100vw, 62vw"
              className="object-cover"
              priority={false}
            />
          </div>
        </div>

        {/* Floating content card */}
        <div className="relative z-10 mx-auto -mt-8 w-[92%] max-w-lg border border-accent bg-accent/30 backdrop-blur-3xl p-6 shadow-[4px_6px_20px_rgba(43,33,30,0.12)]   lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:w-[46%] lg:max-w-none lg:-translate-y-1/2 ">
          <div className="flex flex-col items-center gap-3 text-center lg:items-start lg:text-left outline outline-1 outline-offset-2 outline-accent sm:p-8 lg:p-10 ">
            <p className="text-base lg:text-lg font-semibold tracking-[0.14em] text-primary uppercase">
              {t("subtitle")}
            </p>
            <h2 className="text-balance text-3xl! font-bold! text-foreground sm:text-4xl! lg:text-5xl!">
              {t("title")}
            </h2>
            <p className="max-w-md text-body text-foreground/70 lg:max-w-none">
              {t("description")}
            </p>
            <Link href="/menu" className="mt-2">
              <Button
                variant="solid"
                intent="primary"
                size="md"
                icon={<IconArrowRight aria-hidden="true" />}
                iconPosition="right"
              >
                {t("button")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
