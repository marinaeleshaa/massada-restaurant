import SectionDivider from "@/components/ui/section-divider/SectionDivider";
import React from "react";
import { getTranslations } from "next-intl/server";
import NewAtMassadaCard from "../components/NewAtMassadaCard";

const NewAtMassadaSection = async () => {
  const t = await getTranslations("homePage.newAtMassadaSection");

  return (
    <div className="w-full  ">
      <SectionDivider intent="primary" position="bottom" direction="up" />
      <div className="w-full h-full bg-primary PageLayout pb-10">
        <div className="flex flex-col items-center justify-center">
          <h4 className="text-2xl font-bold text-accent!">{t("subtitle")}</h4>
          <h2 className=" font-bold text-background!">{t("title")}</h2>
          <p className=" text-body text-background-secondary/70 max-w-[80%] mx-auto text-center">
            {t("description")}
          </p>
        </div>
        <div className="mx-auto grid w-full max-w-[85%] grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-accent/30">
          <NewAtMassadaCard
            title={t("cards.sandwich")}
            image="/new/hot-chicken-sandwich.jpeg"
            prices={[
              { label: t("small"), value: "€10" },
              { label: t("large"), value: "€13" },
            ]}
            className="md:pr-6"
          />
          <NewAtMassadaCard
            title={t("cards.kapsalon")}
            image="/new/hot-chicken-kapsalon.jpeg"
            prices={[
              { label: t("small"), value: "€12" },
              { label: t("large"), value: "€16" },
            ]}
            className="md:px-6 md:pt-8"
          />
          <NewAtMassadaCard
            title={t("cards.pizza")}
            image="/new/hot-chicken-pizza.jpeg"
            prices={[{ value: "€16" }]}
            className="md:pl-6"
          />
        </div>
      </div>
      <SectionDivider intent="primary" position="top" direction="down" />
    </div>
  );
};

export default NewAtMassadaSection;
