import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { FilterBar } from "@/components/shared/FilterBar";
import { articles } from "@/data";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Learn with Us",
  description:
    "Gardening tips, sustainability guides, and stories from the plant world.",
};

const categories = [
  { slug: "gardening", label: "Gardening" },
  { slug: "sustainability", label: "Sustainability" },
];

export default function LearnPage() {
  return (
    <>
      <PageHero title="Learn with Us" subtitle="Articles, guides, and resources for your green journey." image={images.pageHeroLearn} imageAlt="Learn" />
      <div className="container-wide py-16 md:py-24">
        <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">
          Articles & Guides
        </h2>
        <p className="text-gray-600 mb-8">Practical tips and inspiration for your own green journey.</p>
        <div className="mb-8">
          <Suspense fallback={<div className="h-10" />}>
            <FilterBar categories={categories} paramName="category" />
          </Suspense>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>

        <section className="mt-20 pt-16 border-t border-gray-200">
          <h2 className="font-display text-xl font-bold text-gray-900 mb-4">Explore Resources</h2>
          <p className="text-gray-600 mb-6">
            What&apos;s visiting, what&apos;s blooming, and more guides to make the most of your trip.
          </p>
          <ul className="space-y-3">
            <li>
              <Link href="/visit" className="text-brand-purple hover:underline font-medium">
                What&apos;s Visiting — Plan your trip
              </Link>
            </li>
            <li>
              <Link href="/events" className="text-brand-purple hover:underline font-medium">
                What&apos;s Blooming — Seasonal events and displays
              </Link>
            </li>
            <li>
              <Link href="/attractions" className="text-brand-purple hover:underline font-medium">
                View all Attractions
              </Link>
            </li>
          </ul>
        </section>

        <div className="mt-16 pt-16 border-t border-gray-200">
          <Link
            href="/visit"
            className="inline-flex items-center justify-center h-12 px-8 bg-brand-purple text-white font-semibold hover:bg-brand-purple-light transition-colors"
          >
            Plan Your Visit
          </Link>
        </div>
      </div>
    </>
  );
}
