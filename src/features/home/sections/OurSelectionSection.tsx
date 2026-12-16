import Button from "@/components/ui/button/Button";
import SectionDivider from "@/components/ui/section-divider/SectionDivider";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

const OurSelectionSection = async () => {
  const t = await getTranslations("homePage.ourSelectionSection");

  return (
    <div className="w-full">
      <SectionDivider intent="neutral" className="relative z-[1] text-espresso" />
      <div className="relative z-0 -mt-[4px] w-full bg-espresso pb-[4px]">
        <div className="mx-auto grid max-w-[85%] grid-cols-1 items-center gap-10 py-10  lg:grid-cols-3">
          <div className="flex flex-col justify-center items-center lg:items-start lg:justify-center gap-y-6">
            <div className="flex flex-col items-center lg:items-start justify-center lg:gap-y-2 lg:gap-y-4">
              <h4 className="font-bold text-accent">{t("subtitle")}</h4>
              <h1 className="text-4xl lg:text-5xl! lg:text-6xl! text-background">{t("title")}</h1>
              <p className="text-sm! lg:text-lg!  text-background/40">
                {t("description")}
              </p>
            </div>
            <Button intent="primary">{t("button")}</Button>
          </div>

          {/* Outer frame is shorter so the bottom-[20%] lift does not leave empty space.
              Inner keeps the original aspect, so image % positions stay the same. */}
          <div className="relative w-full  aspect-[25/16] min-h-[220px] sm:min-h-[220px] md:min-h-[278px] lg:col-span-2 lg:min-h-[336px]">
            <div className="absolute inset-x-0 top-0 aspect-[5/4] w-full ">
              <div className="absolute left-[14%] top-[6%] z-[1] w-[50%] xl:w-[58%] max-w-[350px] 2xl:max-w-[420px] aspect-[350/200] 2xl:aspect-[420/240] xl:left-[18%] xl:top-[4%]">
                <div className="relative w-full h-full border border-accent before:content-[''] before:absolute before:-left-2 before:-top-2 before:border before:border-terracotta before:z-[-1] before:w-[10%] before:h-[20%] before:border-b-0 before:border-r-0 after:content-[''] after:absolute after:-right-2 after:-top-2 after:border after:border-terracotta after:z-[-1] after:w-[5%] after:h-[10%] after:border-b-0 after:border-l-0">
                  <Image
                    src="/our-selection/Shoarma.jpeg"
                    alt="Shoarma"
                    fill
                    sizes="(max-width: 768px) 60vw, (max-width: 1024px) 40vw, 350px"
                    className="object-cover"
                  />
                  <div className="absolute bottom-0 left-0 w-full h-full bg-linear-to-b from-espresso to-transparent flex items-start justify-start p-2">
                    <p className="font-serif text-xl text-background">
                      Shoarma Massada
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute right-2 top-[15%] z-[3] w-[30%] xl:w-[34%] max-w-[200px] 2xl:max-w-[250px] aspect-[200/220] 2xl:aspect-[230/250]">
                <div className="relative w-full h-full border border-accent
                after:content-[''] after:absolute after:-right-2 after:-bottom-2 after:border after:border-terracotta after:z-[-1] after:w-[25%] after:h-[20%] after:border-t-0 after:border-l-0">
                  <Image
                    src="/our-selection/Pizza.jpeg"
                    alt="Pizza"
                    fill
                    sizes="(max-width: 768px) 40vw, (max-width: 1024px) 25vw, 200px"
                    className="object-cover"
                  />
                  <div className="absolute bottom-0 left-0 w-full h-full bg-linear-to-t from-espresso to-transparent flex items-end justify-start p-2">
                    <p className="font-serif text-xl text-background">
                      Pizza Massada
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute left-2 top-[30%] z-[2] w-[30%] xl:w-[34%] max-w-[200px] 2xl:max-w-[250px] aspect-[200/220] 2xl:aspect-[230/250] xl:top-[30%]">
                <div className="relative w-full h-full border border-accent 
                before:content-[''] before:absolute before:-left-2 before:-top-2 before:border before:border-terracotta before:z-[-4] before:w-[20%] before:h-[20%] before:border-b-0 before:border-r-0">
                  <Image
                    src="/our-selection/Kapsalon.jpeg"
                    alt="Kapsalon"
                    fill
                    sizes="(max-width: 768px) 40vw, (max-width: 1024px) 25vw, 200px"
                    className="object-cover"
                  />
                  <div className="absolute bottom-0 left-0 w-full h-full bg-linear-to-t from-espresso to-transparent flex items-end justify-start p-2">
                    <p className="font-serif text-xl text-background">
                      Kapsalon Shoarma
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-[18%] xl:bottom-[22%] right-[14%] z-[2] w-[50%] xl:w-[58%] max-w-[350px] 2xl:max-w-[420px] aspect-[350/200] 2xl:aspect-[420/240] xl:right-[18%]">
                <div className="relative w-full h-full border border-accent
                after:content-[''] after:absolute after:-right-2 after:-bottom-2 after:border after:border-terracotta after:z-[-1] after:w-[15%] after:h-[20%] after:border-t-0 after:border-l-0

                before:content-[''] before:absolute before:-left-2 before:-bottom-2 before:border before:border-terracotta before:z-[-1] before:w-[5%] before:h-[10%] before:border-t-0 before:border-r-0
                ">
                  <Image
                    src="/our-selection/Mixed Grill.jpeg"
                    alt="Mixed Grill"
                    fill
                    sizes="(max-width: 768px) 60vw, (max-width: 1024px) 40vw, 350px"
                    className="object-cover "
                  />
                  <div className="absolute bottom-0 left-0 w-full h-full bg-linear-to-t from-espresso to-transparent flex items-end justify-start p-2">
                    <p className="font-serif text-xl text-background">
                      Mixed Grill Cairo
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <SectionDivider
        intent="neutral"
        direction="down"
        className="relative z-[1] -mt-[4px] text-espresso"
      />
    </div>
  );
};

export default OurSelectionSection;
