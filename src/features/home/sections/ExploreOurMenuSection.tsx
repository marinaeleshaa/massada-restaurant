import React from "react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import MenuCategorySlider from "../components/MenuCategorySlider";
import SectionDivider from "@/components/ui/section-divider/SectionDivider";

const menuItems = [
  {
    title: "Sandwiches",
    description: "2 Items",
    image: "/menu-categories/Sandwiches.jpeg",
  },
  {
    title: "Loaded Fries",
    description: "8 Items",
    image: "/menu-categories/Loaded Fries.jpeg",
  },
  {
    title: "Turkish Pizza",
    description: "12 Items",
    image: "/menu-categories/Turkish Pizza.jpeg",
  },
  {
    title: "Pizza",
    description: "10 Items",
    image: "/menu-categories/Pizza.jpeg",
  },
  {
    title: "Meal Platters",
    description: "6 Items",
    image: "/menu-categories/Meal Platters.jpeg",
  },
  {
    title: "BBQ Ribs",
    description: "2 Items",
    image: "/menu-categories/BBQ Ribs.jpeg",
  },
  {
    title: "Main Courses",
    description: "10 Items",
    image: "/menu-categories/Main Courses.jpeg",
  },
  {
    title: "Salads",
    description: "8 Items",
    image: "/menu-categories/Salads.jpeg",
  },
  {
    title: "New at Massada",
    description: "2 Items",
    image: "/menu-categories/New at Massada.jpeg",
  },
  {
    title: "Kids' Meals",
    description: "2 Items",
    image: "/menu-categories/Kids' Meals.jpeg",
  },
];

const ExploreOurMenuSection = async () => {
  const t = await getTranslations("homePage.exploreOurMenuSection");
  return (
    <div className="flex flex-col items-center justify-center  max-w-[85%] mx-auto ">
      <div className="flex flex-col items-center justify-center">
        <h2 className="text-label font-bold">{t("title")}</h2>
        <p className=" text-muted-foreground text-center max-w-[80%] mx-auto md:max-w-full ">{t("description")}</p>
      </div>
      <MenuCategorySlider>
        {[...menuItems, ...menuItems, ...menuItems, ...menuItems].map(
          (item, index) => (
            <div
              key={`${item.title}-${index}`}
              className="group flex flex-col gap-4 items-center justify-start shrink-0 w-37.5 cursor-pointer"
            >
              {/* Image wrapper: lifts up on hover */}
              <div className="relative w-37.5 h-37.5 transition-transform duration-500 ease-out group-hover:-translate-y-2">
                {/* Soft gradient glow behind */}
                <div className="absolute -inset-2 rounded-full bg-linear-to-tr from-accent/45 via-primary/20 to-terracotta/30 opacity-0 blur-md scale-90 transition-all duration-500 group-hover:opacity-70 group-hover:scale-110 motion-reduce:transition-none" />

                {/* Spinning dashed ring */}
                <div className="absolute -inset-1.5 rounded-full border-2 border-dashed border-accent/80 opacity-0 scale-75 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100 group-hover:animate-[spin_30s_linear_infinite] motion-reduce:animate-none" />

                {/* Circle that clips the zooming image */}
                <div className="relative w-full h-full rounded-full overflow-hidden shadow-md transition-shadow duration-500 group-hover:shadow-2xl">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={160}
                    height={160}
                    className="w-full h-full aspect-square object-cover transition-all duration-700 ease-out group-hover:scale-125 group-hover:rotate-3 group-hover:brightness-90"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-end pb-5 bg-linear-to-t from-espresso via-primary/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                </div>
              </div>

              {/* Title with animated underline */}
              <div className="flex flex-col items-center justify-start">
                <h3 className="relative text-[20px]! font-semibold text-center transition-colors duration-300 ">
                  {item.title}
                  <span className="absolute left-0 -bottom-1 h-0.5 w-full origin-center scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
                </h3>
              </div>
            </div>
          ),
        )}
      </MenuCategorySlider>
    </div>
  );
};

export default ExploreOurMenuSection;
