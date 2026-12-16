import React from "react";
import { getTranslations } from "next-intl/server";
import { IconArrowRight } from "@tabler/icons-react";
import { Link } from "@/i18n/navigation";
import Button from "@/components/ui/button/Button";
import MoreToEnjoyCard from "../components/MoreToEnjoyCard";

const MoreToEnjoySection = async () => {
  const t = await getTranslations("homePage.moreToEnjoySection");

  return (
    <div className="mx-auto grid w-full max-w-[85%] grid-cols-1 gap-6 py-4 lg:grid-cols-2">
      {/* left side */}
      <div className="flex flex-col justify-between gap-8">
        <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-2 text-center sm:gap-3 lg:mx-0 lg:max-w-[85%] lg:items-start lg:text-left">
          <h4 className="text-xl font-bold text-primary! sm:text-2xl">{t("subtitle")}</h4>
          <h2 className="text-balance text-3xl! font-bold! sm:text-4xl! lg:text-5xl!">{t("title")}</h2>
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
        {/* 2 imgs */}
        <div className="grid grid-cols-2 gap-4">
          <MoreToEnjoyCard
            title={t("cards.salad")}
            category={t("categories.salads")}
            image="/more-to-enjoy/Meal Platters.jpeg"
          />
          <MoreToEnjoyCard
            title={t("cards.bread")}
            category={t("categories.sides")}
            image="/more-to-enjoy/Main Courses.jpeg"
          />
        </div>
      </div>
      {/* right side */}
      <div className="grid grid-cols-3  gap-4">
        {/* 3 imgs */}
        <MoreToEnjoyCard
          title={t("cards.fries")}
          category={t("categories.sides")}
          image="/more-to-enjoy/Loaded Fries.jpeg"
          imageClassName="aspect-[16/9] md:aspect-auto md:min-h-60 md:flex-1"
          className="col-span-3"
        />
        <MoreToEnjoyCard
          title={t("cards.olives")}
          category={t("categories.sides")}
          image="/more-to-enjoy/Kids' Meals.jpeg"
          imageClassName="h-28 sm:h-36"
          className="col-span-2"
        />
        <MoreToEnjoyCard
          title={t("cards.garlicSauce")}
          category={t("categories.extras")}
          image="/more-to-enjoy/Kids' Meals.jpeg"
          //   image="/more-to-enjoy/BBQ Ribs.jpeg"
          imageClassName="h-28 sm:h-36"
          className="col-span-1"
        />
      </div>
    </div>
  );
};

export default MoreToEnjoySection;
