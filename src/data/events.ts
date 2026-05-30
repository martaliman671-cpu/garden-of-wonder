import type { Event } from "@/types";
import { images } from "./images";

export const events: Event[] = [
  {
    slug: "bloom-festival",
    title: "Bloom Festival",
    shortDescription:
      "A month-long celebration of flowers with live music, workshops, and stunning displays across the gardens.",
    fullDescription:
      "Bloom Festival transforms the garden into a floral wonderland. Each week highlights a different theme—from roses to tropical exotics—with complementary workshops, live performances, and artisan markets. Special evening sessions feature illuminated displays and outdoor concerts. It's the perfect time to see the gardens at their most colorful and to join in hands-on activities for all ages.",
    image: images.eventBloom,
    category: "seasonal",
    tags: ["flowers", "festival", "music", "workshops"],
    dateRange: "April 1 – April 30",
    schedule: [
      "Week 1: Roses & Romance",
      "Week 2: Tropical Exotics",
      "Week 3: Wildflowers & Meadows",
      "Week 4: Night Blooms & Illumination",
    ],
    location: "Gardens-wide",
    ctaLabel: "Get Bloom Festival Tickets",
    featured: true,
  },
  {
    slug: "orchid-workshop",
    title: "Orchid Care Workshop",
    shortDescription:
      "Learn potting, watering, and light requirements for orchids from our horticulture team.",
    fullDescription:
      "Our Orchid Care Workshop is a half-day session led by expert horticulturists. You'll learn how to repot orchids, manage watering and humidity, and provide the right light for different genera. Each participant takes home a potted orchid and a care guide. No prior experience needed—just curiosity and a love for these elegant plants.",
    image: images.eventOrchidWorkshop,
    category: "workshops",
    tags: ["orchid", "workshop", "horticulture", "hands-on"],
    dateRange: "Every second Saturday, 9:00 AM – 12:00 PM",
    schedule: ["Introduction & botany", "Hands-on potting", "Q&A and take-home care"],
    location: "Cloud Canopy Education Room",
    ctaLabel: "Book Orchid Workshop",
    featured: false,
  },
  {
    slug: "harvest-celebration",
    title: "Harvest Celebration",
    shortDescription:
      "Autumn festival with harvest displays, cooking demos, and family activities in the Heritage Garden.",
    fullDescription:
      "Harvest Celebration honors the bounty of the growing season. The Heritage Garden becomes the stage for harvest displays, cooking demonstrations using garden produce, and family activities like seed saving and pumpkin decorating. Local food vendors and live folk music create a festive atmosphere. Don't miss the giant vegetable weigh-in and the best-preserve competition.",
    image: images.eventHarvest,
    category: "seasonal",
    tags: ["harvest", "autumn", "family", "food"],
    dateRange: "October 12 – October 14",
    schedule: [
      "Saturday: Opening ceremony & market",
      "Sunday: Cooking demos & family activities",
      "Monday: Weigh-in & awards",
    ],
    location: "Heritage Garden & main lawns",
    ctaLabel: "Join Harvest Celebration",
    featured: true,
  },
  {
    slug: "night-garden",
    title: "Night Garden",
    shortDescription:
      "After-dark experience with illuminated installations and guided twilight walks.",
    fullDescription:
      "Night Garden opens the gates after sunset for a magical after-dark experience. Specially designed light installations highlight plants and architecture; guided twilight walks reveal nocturnal wildlife and fragrant night-blooming species. The Supertree Grove light show is included, and select conservatories stay open with reduced lighting for a different perspective. Hot drinks and light bites are available.",
    image: images.eventNight,
    category: "seasonal",
    tags: ["night", "lights", "twilight", "guided"],
    dateRange: "Selected Fridays & Saturdays, November – February",
    schedule: ["Gates open 6:00 PM", "Twilight walk 6:30 PM", "Supertree show 8:00 PM"],
    location: "Gardens-wide",
    ctaLabel: "Book Night Garden",
    featured: false,
  },
  {
    slug: "composting-basics",
    title: "Composting Basics",
    shortDescription:
      "Practical workshop on home composting: bins, materials, and troubleshooting.",
    fullDescription:
      "Composting Basics is a two-hour workshop that demystifies home composting. We cover what to compost and what to avoid, different bin systems, and how to fix common problems like odor or slow decomposition. You'll leave with a simple recipe for great compost and optional resources for purchasing or building a bin. Suitable for beginners and those who've tried and struggled.",
    image: images.gardenHeritage,
    category: "workshops",
    tags: ["composting", "sustainability", "workshop", "home"],
    dateRange: "First Sunday of each month, 10:00 AM – 12:00 PM",
    schedule: ["Theory and materials", "Hands-on demo", "Q&A and resources"],
    location: "Learning Pavilion",
    ctaLabel: "Register for Composting Basics",
    featured: false,
  },
  {
    slug: "winter-lights",
    title: "Winter Lights",
    shortDescription:
      "Holiday season light trail through the gardens with festive installations and hot chocolate stops.",
    fullDescription:
      "Winter Lights transforms the garden into a twinkling trail from late November through early January. Follow a curated route past illuminated trees, light sculptures, and themed installations. Stops along the way offer hot chocolate, seasonal treats, and photo opportunities. The trail is family-friendly and runs every evening; timed entry helps manage flow and ensures a comfortable experience.",
    image: images.eventWinter,
    category: "seasonal",
    tags: ["winter", "lights", "holiday", "family"],
    dateRange: "November 22 – January 5",
    schedule: ["Trail opens 5:00 PM", "Last entry 8:30 PM", "Garden closes 10:00 PM"],
    location: "Main loop and Supertree Grove",
    ctaLabel: "Get Winter Lights Tickets",
    featured: true,
  },
];
