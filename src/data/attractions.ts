import type { Attraction } from "@/types";
import { images } from "./images";

export const attractions: Attraction[] = [
  {
    slug: "childrens-garden",
    title: "Active Garden & PropNex Family Zone",
    shortDescription:
      "A playful outdoor space for the whole family with play structures, water features, and green lawns.",
    fullDescription:
      "Active Garden & Family Zone offers fun under the sun for all ages. Explore play structures, splash zones, and open lawns set among lush planting. Perfect for a family day out.",
    image: images.childrenGarden,
    category: "outdoor",
    tags: ["family", "play", "outdoor", "water"],
    highlights: [
      "Family play areas",
      "Water features",
      "Open lawns",
      "Shaded rest spots",
    ],
    visitorInfo: {
      bestTime: "Morning or late afternoon",
      duration: "1–2 hours",
      accessibility: "Fully accessible",
    },
    ctaLabel: "Explore Active Garden",
    featured: true,
  },
  {
    slug: "cloud-canopy",
    title: "Cloud Forest",
    shortDescription:
      "Walk among the treetops in our elevated glass-dome conservatory filled with mist and rare cloud-forest species.",
    fullDescription:
      "Cloud Forest is a breathtaking conservatory that recreates the cool, moist conditions of tropical highland forests. Stroll along elevated walkways through layers of mist and discover rare orchids, ferns, and carnivorous plants from mountain regions around the world.",
    image: images.cloudForest,
    category: "conservatories",
    tags: ["conservatory", "orchids", "mist", "elevated"],
    highlights: [
      "Elevated treetop walkways",
      "Rare cloud-forest species",
      "Controlled mist environment",
      "Orchid and fern collections",
    ],
    visitorInfo: {
      bestTime: "Morning or late afternoon",
      duration: "45–60 minutes",
      accessibility: "Wheelchair accessible; elevators available",
    },
    ctaLabel: "Explore Cloud Canopy",
    featured: true,
  },
  {
    slug: "bloom-dome",
    title: "Flower Dome",
    shortDescription:
      "A Mediterranean-inspired glasshouse showcasing seasonal flower displays and aromatic gardens. The only season here is Spring.",
    fullDescription:
      "Flower Dome brings the sun-drenched landscapes of the Mediterranean to life. From olive groves to lavender fields, citrus orchards to seasonal flower meadows, this conservatory rotates its displays throughout the year.",
    image: images.flowerDome,
    category: "conservatories",
    tags: ["flowers", "mediterranean", "seasonal", "fragrance"],
    highlights: [
      "Seasonal flower rotations",
      "Mediterranean flora",
      "Aromatic gardens",
      "Photo-worthy displays",
    ],
    visitorInfo: {
      bestTime: "Any time; displays change seasonally",
      duration: "30–45 minutes",
      accessibility: "Fully accessible",
    },
    ctaLabel: "Discover Bloom Dome",
    featured: true,
  },
  {
    slug: "floral-fantasy",
    title: "Floral Fantasy",
    shortDescription:
      "The stuff dreams are made of. An immersive tunnel of flowers and hanging displays.",
    fullDescription:
      "Floral Fantasy is an immersive experience with colorful flowers and plants arranged in stunning displays. Walk through tunnel-like installations and discover the beauty of seasonal blooms.",
    image: images.floralFantasy,
    category: "conservatories",
    tags: ["flowers", "immersive", "display", "tunnel"],
    highlights: [
      "Immersive flower tunnel",
      "Hanging displays",
      "Seasonal blooms",
      "Photo-worthy installations",
    ],
    visitorInfo: {
      bestTime: "Any time",
      duration: "30–45 minutes",
      accessibility: "Fully accessible",
    },
    ctaLabel: "Explore Floral Fantasy",
    featured: true,
  },
  {
    slug: "supertree-grove",
    title: "Supertree Grove",
    shortDescription:
      "Iconic vertical gardens that blend art, technology, and nature in a striking canopy experience.",
    fullDescription:
      "Supertree Grove features towering vertical gardens that rise like living sculptures. Each structure is clad in ferns, vines, and flowering climbers, with integrated solar panels and rainwater collection. By day they provide shade and habitat; by night they come alive with a gentle light show. The elevated walkway between selected trees offers panoramic views of the entire garden.",
    image: images.supertreeGrove,
    category: "outdoor",
    tags: ["vertical garden", "solar", "iconic", "night show"],
    highlights: [
      "Vertical garden structures",
      "Solar and sustainability tech",
      "Elevated walkway",
      "Evening light display",
    ],
    visitorInfo: {
      bestTime: "Sunset for day and night views",
      duration: "30–45 minutes",
      accessibility: "Ground level fully accessible; walkway has steps",
    },
    ctaLabel: "Experience Supertree Grove",
    featured: true,
  },
  {
    slug: "water-lily-lagoon",
    title: "Water Lily Lagoon",
    shortDescription:
      "Serene water gardens featuring giant water lilies and lotus in still pools and flowing channels.",
    fullDescription:
      "Water Lily Lagoon is a series of interconnected pools and channels where water lilies, lotus, and aquatic plants create a peaceful landscape. Giant Victoria lilies share space with delicate lotuses and floating gardens. Boardwalks and viewing platforms let you get close to the blooms and the wildlife that calls the lagoon home.",
    image: images.waterLily,
    category: "gardens",
    tags: ["water garden", "lilies", "lotus", "serene"],
    highlights: [
      "Giant water lilies",
      "Lotus varieties",
      "Boardwalks and platforms",
      "Aquatic wildlife",
    ],
    visitorInfo: {
      bestTime: "Morning for open blooms",
      duration: "25–35 minutes",
      accessibility: "Boardwalks are accessible",
    },
    ctaLabel: "Explore the Lagoon",
    featured: false,
  },
  {
    slug: "childrens-garden-alt",
    title: "Children's Garden",
    shortDescription:
      "A playful, interactive space where young visitors can splash, climb, and discover plants through play.",
    fullDescription:
      "The Children's Garden is designed for curiosity and movement. Water play areas, climbing structures shaped like seeds and leaves, and discovery trails invite kids to touch, smell, and explore. Plant-themed play zones teach growth cycles and pollination in a fun, hands-on way. Shaded rest areas and family facilities make it easy to spend a full morning or afternoon.",
    image: images.childrenGarden,
    category: "outdoor",
    tags: ["family", "play", "interactive", "water play"],
    highlights: [
      "Water play and splash zones",
      "Plant-themed play structures",
      "Discovery trails",
      "Family facilities",
    ],
    visitorInfo: {
      bestTime: "Early morning or late afternoon in summer",
      duration: "1–2 hours",
      accessibility: "Designed for all abilities; some areas may have terrain",
    },
    ctaLabel: "Plan a Family Visit",
    featured: false,
  },
  {
    slug: "bamboo-forest",
    title: "Bamboo Forest",
    shortDescription:
      "A calming grove of bamboo species from around the world, with paths and pavilions for reflection.",
    fullDescription:
      "Bamboo Forest offers a tranquil escape among towering and dwarf bamboo species. Winding paths lead through groves that rustle in the breeze; quiet pavilions provide spots for rest and reflection. Interpretive panels explain the uses of bamboo in construction, crafts, and cuisine across cultures, and the role of bamboo in sustainable design.",
    image: images.bamboo,
    category: "gardens",
    tags: ["bamboo", "tranquil", "pavilions", "sustainable"],
    highlights: [
      "Diverse bamboo species",
      "Pavilions and rest areas",
      "Cultural and sustainable stories",
      "Sound and wind in the grove",
    ],
    visitorInfo: {
      bestTime: "When breezy for rustling effect",
      duration: "20–30 minutes",
      accessibility: "Paved and compacted paths",
    },
    ctaLabel: "Walk the Bamboo Forest",
    featured: false,
  },
  {
    slug: "sunset-meadow",
    title: "Sunset Meadow",
    shortDescription:
      "Open grasslands and wildflower meadows with sweeping views, best enjoyed at golden hour.",
    fullDescription:
      "Sunset Meadow is an expansive outdoor space of grasses and seasonal wildflowers. Rolling terrain and open sightlines make it ideal for picnics, photography, and simply watching the sky change color. Native grasses and perennials support pollinators and birds, and the meadow is managed to bloom in waves from spring through autumn.",
    image: images.meadow,
    category: "outdoor",
    tags: ["meadow", "wildflowers", "sunset", "picnic"],
    highlights: [
      "Wildflower and grass meadows",
      "Sweeping views",
      "Picnic-friendly",
      "Pollinator habitat",
    ],
    visitorInfo: {
      bestTime: "Golden hour for best light",
      duration: "Flexible; allow 30+ minutes",
      accessibility: "Some areas are mown paths; terrain may be uneven",
    },
    ctaLabel: "Visit Sunset Meadow",
    featured: false,
  },
];
