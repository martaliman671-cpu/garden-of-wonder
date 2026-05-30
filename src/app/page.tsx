import { HomeHero } from "@/components/sections/HomeHero";
import { HomeAttractions } from "@/components/sections/HomeAttractions";
import { HomeSustainability } from "@/components/sections/HomeSustainability";
import { HomeBlooming } from "@/components/sections/HomeBlooming";
import { HomeEventsCarousel } from "@/components/sections/HomeEventsCarousel";
import { HomePromoCarousel } from "@/components/sections/HomePromoCarousel";
import { HomeWorldOfGardens } from "@/components/sections/HomeWorldOfGardens";
import { HomeVideo } from "@/components/sections/HomeVideo";
import { HomeVisitors } from "@/components/sections/HomeVisitors";
import { HomeSeeYou } from "@/components/sections/HomeSeeYou";
import { HomeAppDownload } from "@/components/sections/HomeAppDownload";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeAttractions />
      <HomeSustainability />
      <HomeBlooming />
      <HomeEventsCarousel />
      <HomePromoCarousel />
      <HomeWorldOfGardens />
      <HomeVideo />
      <HomeVisitors />
      <HomeSeeYou />
      <HomeAppDownload />
    </>
  );
}
