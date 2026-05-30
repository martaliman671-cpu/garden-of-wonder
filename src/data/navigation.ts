import type { NavItem } from "@/types";

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Attractions",
    href: "/attractions",
    children: [
      { label: "All Attractions", href: "/attractions" },
      { label: "Gardens", href: "/attractions?category=gardens" },
      { label: "Conservatories", href: "/attractions?category=conservatories" },
      { label: "Outdoor", href: "/attractions?category=outdoor" },
    ],
  },
  {
    label: "Events",
    href: "/events",
    children: [
      { label: "All Events", href: "/events" },
      { label: "Seasonal", href: "/events?category=seasonal" },
      { label: "Workshops", href: "/events?category=workshops" },
    ],
  },
  { label: "Promotions", href: "/promotions" },
  { label: "Plan Your Visit", href: "/visit" },
  {
    label: "Learn",
    href: "/learn",
    children: [
      { label: "All Articles", href: "/learn" },
      { label: "Gardening", href: "/learn?category=gardening" },
      { label: "Sustainability", href: "/learn?category=sustainability" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
