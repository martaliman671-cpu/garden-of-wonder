import type { SiteMetadata } from "@/types";

export const siteMetadata: SiteMetadata = {
  siteName: "Gardens by the Bay",
  tagline: "Where Nature Meets Imagination",
  description:
    "Gardens by the Bay is a world-class botanical destination offering immersive gardens, sustainable architecture, and year-round events for visitors of all ages.",
  baseUrl: process.env.NEXT_PUBLIC_BASE_URL ?? "https://gardenofwonder.example",
  ogImage:
    "https://images.unsplash.com/photo-1528181304800-259b08848526?w=1200&q=90",
};

/** Ticket portal page (local copy of booking flow). */
export const TICKET_URL = "/tickets";
