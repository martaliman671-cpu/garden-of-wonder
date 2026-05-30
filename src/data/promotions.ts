import type { Promotion } from "@/types";
import { images } from "./images";

export const promotions: Promotion[] = [
  {
    slug: "fog-promotion",
    title: "Friends of the Gardens Membership Promotion",
    shortDescription: "Unlimited Visits All Year Long!",
    image: images.promoFamily,
    ctaLabel: "View Promotion",
    ctaHref: "/promotions#fog",
    promotionType: "Membership Promotion",
    dateRange: "4 - 31 Mar 2026",
    location: "Gardens by the Bay",
  },
  {
    slug: "floral-imba-bundle",
    title: "Floral Fantasy and IMBA Theatre Exhibition Bundle Promotion",
    shortDescription: "Bundle access to Floral Fantasy & IMBA Theatre.",
    image: images.promoGardenPath,
    ctaLabel: "View Promotion",
    ctaHref: "/promotions#bundle",
    promotionType: "Attraction Promotion",
    dateRange: "Thu, 26 Feb - Sun, 12 Apr 2026",
    location: "Floral Fantasy & IMBA Theatre",
  },
  {
    slug: "mlp-promotion",
    title: "MY LITTLE PONY: Petals of Friendship at Floral Fantasy Promotion",
    shortDescription: "Special promotion for the Floral Fantasy experience.",
    image: images.promoGardenWalk,
    ctaLabel: "View Promotion",
    ctaHref: "/promotions#mlp",
    promotionType: "Attraction Promotion",
    dateRange: "11 Dec 2025 - 12 Apr 2026",
    location: "Gardens by the Bay",
  },
  {
    slug: "safra-flower-dome",
    title: "Enjoy 10% off Flower Dome admission ticket with SAFRA Card",
    shortDescription: "Valid SAFRA members get 10% off Flower Dome tickets.",
    image: images.promoFlowerDome,
    ctaLabel: "Learn more",
    ctaHref: "/promotions#safra",
    promotionType: "Attraction Promotion",
    dateRange: "1 Jun 2025 - 30 Apr 2026",
    location: "Flower Dome",
  },
];
