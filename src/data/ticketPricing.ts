export type VisitorType = "non-resident" | "sg-resident";

export type TicketCategory = "adult" | "child" | "senior";

type PricingTable = {
  [V in VisitorType]: {
    [attractionSlug: string]: {
      [T in TicketCategory]?: {
        price: number; // SGD
      };
    };
  };
};

export const ticketPricing: PricingTable = {
  "non-resident": {
    "cloud-canopy": {
      adult: { price: 32 },
      child: { price: 18 },
      senior: { price: 24 },
    },
    "bloom-dome": {
      adult: { price: 28 },
      child: { price: 15 },
      senior: { price: 22 },
    },
    "floral-fantasy": {
      adult: { price: 24 },
      child: { price: 14 },
      senior: { price: 20 },
    },
    "supertree-grove": {
      adult: { price: 20 },
      child: { price: 12 },
      senior: { price: 16 },
    },
  },
  "sg-resident": {
    "cloud-canopy": {
      adult: { price: 24 },
      child: { price: 14 },
      senior: { price: 18 },
    },
    "bloom-dome": {
      adult: { price: 20 },
      child: { price: 12 },
      senior: { price: 16 },
    },
    "floral-fantasy": {
      adult: { price: 18 },
      child: { price: 10 },
      senior: { price: 14 },
    },
    "supertree-grove": {
      adult: { price: 16 },
      child: { price: 8 },
      senior: { price: 12 },
    },
  },
};

export function getTicketPrice(
  visitorType: VisitorType,
  attractionSlug: string,
  category: TicketCategory
): number | null {
  const v = ticketPricing[visitorType];
  const byAttraction = v?.[attractionSlug];
  const entry = byAttraction?.[category];
  return entry?.price ?? null;
}

