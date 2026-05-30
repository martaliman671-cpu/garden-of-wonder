import type { Article } from "@/types";
import { images } from "./images";

export const articles: Article[] = [
  {
    slug: "intro-to-cloud-forests",
    title: "Introduction to Cloud Forests",
    shortDescription:
      "What are cloud forests, and why do they matter? A primer on these rare, misty ecosystems.",
    fullDescription:
      "Cloud forests are tropical or subtropical montane forests that are frequently shrouded in mist and low-level clouds. This constant moisture supports an incredible diversity of epiphytes—plants that grow on other plants—including orchids, bromeliads, and ferns. Cloud forests are often called 'water towers' because they capture moisture and release it gradually, supplying downstream communities. Despite their importance, they are threatened by climate change and deforestation. In this article we explore their ecology, key species, and what we can do to protect them.",
    image: images.articleCloudForest,
    category: "sustainability",
    tags: ["cloud forest", "ecology", "conservation", "epiphytes"],
    readTime: "6 min read",
    ctaLabel: "Read full article",
    publishedAt: "2024-01-15",
  },
  {
    slug: "watering-plants-right-way",
    title: "Watering Your Plants the Right Way",
    shortDescription:
      "How much, how often, and what time of day? Practical tips for healthier houseplants and garden beds.",
    fullDescription:
      "Overwatering is one of the most common causes of plant loss, but underwatering stresses plants too. The key is to match your watering to the plant's needs, the growing medium, and the conditions in your home or garden. We cover the basics: checking soil moisture, choosing the right time of day, using the right amount of water, and adjusting for seasons. You'll also learn signs of over- and underwatering so you can correct course before it's too late.",
    image: images.articleGardening,
    category: "gardening",
    tags: ["watering", "houseplants", "garden", "tips"],
    readTime: "5 min read",
    ctaLabel: "Read full article",
    publishedAt: "2024-02-01",
  },
  {
    slug: "vertical-gardens-sustainability",
    title: "Vertical Gardens and Urban Sustainability",
    shortDescription:
      "How vertical gardens cool cities, support wildlife, and fit into sustainable design.",
    fullDescription:
      "Vertical gardens—living walls and green facades—are increasingly part of urban design. They provide cooling through evapotranspiration, improve air quality, reduce noise, and create habitat for insects and birds. This article looks at how they work, which plants perform best, and how they integrate with rainwater harvesting and solar design. We also tour some iconic vertical garden projects and share principles you can apply at home or in community spaces.",
    image: images.articleVertical,
    category: "sustainability",
    tags: ["vertical garden", "urban", "sustainability", "green wall"],
    readTime: "8 min read",
    ctaLabel: "Read full article",
    publishedAt: "2024-02-20",
  },
  {
    slug: "native-plants-pollinators",
    title: "Native Plants for Pollinators",
    shortDescription:
      "Choose native plants to support bees, butterflies, and other pollinators in your region.",
    fullDescription:
      "Native plants have evolved with local pollinators and often provide the best nectar, pollen, and habitat. We outline why natives matter for pollinator health, which plant families are most valuable, and how to create a sequence of bloom from spring to fall. You'll get regional tips and a starter plant list that works in many temperate gardens. Even a small patch of natives can make a real difference for bees and butterflies.",
    image: images.articlePollinators,
    category: "gardening",
    tags: ["native plants", "pollinators", "bees", "butterflies"],
    readTime: "7 min read",
    ctaLabel: "Read full article",
    publishedAt: "2024-03-05",
  },
  {
    slug: "rainwater-in-garden",
    title: "Using Rainwater in the Garden",
    shortDescription:
      "Collecting and using rainwater saves water and benefits plants. Here's how to get started.",
    fullDescription:
      "Rainwater is free, relatively soft, and often preferred by plants over chlorinated tap water. This guide covers the basics of rainwater harvesting: roof collection, storage options (barrels to larger tanks), and simple distribution methods. We also address safety (mosquitoes, overflow) and how to use rainwater efficiently in the garden. Whether you start with a single barrel or plan a larger system, you'll find practical steps and best practices.",
    image: images.articleRainwater,
    category: "sustainability",
    tags: ["rainwater", "harvesting", "water saving", "garden"],
    readTime: "6 min read",
    ctaLabel: "Read full article",
    publishedAt: "2024-03-18",
  },
  {
    slug: "seasonal-pruning-guide",
    title: "A Seasonal Pruning Guide",
    shortDescription:
      "When and how to prune trees, shrubs, and perennials for health and shape.",
    fullDescription:
      "Pruning at the right time and in the right way keeps plants healthy and attractive. This guide walks through the calendar: what to prune in dormancy, what to prune after bloom, and what to avoid in certain seasons. We cover clean cuts, tool care, and the basics of thinning vs. heading. Trees, flowering shrubs, and perennials each get a section so you can prune with confidence and avoid common mistakes.",
    image: images.articlePruning,
    category: "gardening",
    tags: ["pruning", "trees", "shrubs", "seasonal"],
    readTime: "7 min read",
    ctaLabel: "Read full article",
    publishedAt: "2024-04-01",
  },
];
