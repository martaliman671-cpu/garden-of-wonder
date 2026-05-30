import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { FilterBar } from "@/components/shared/FilterBar";
import { events, attractions } from "@/data";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Calendar of Events",
  description:
    "Seasonal festivals, workshops, and special experiences at Garden of Wonder.",
};

const categories = [
  { slug: "seasonal", label: "Seasonal" },
  { slug: "workshops", label: "Workshops" },
];

const relatedAttractions = attractions.filter((a) => a.featured).slice(0, 3);

export default function EventsPage() {
  return (
    <>
      <PageHero
        title="Seize the season"
        subtitle="Festivals, exhibits, and special events at the Gardens."
        image={images.pageHeroEvents}
        imageAlt="Events"
      />

      <div className="container-wide py-16 md:py-24">
        <div className="max-w-3xl mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900">
            Upcoming events
          </h2>
          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            Be part of our festival celebrations, exclusive exhibits, special performances, and
            other pop-up events that are refreshed as seasons change. Check out what&apos;s in
            the line up now!
          </p>
        </div>

        <div className="mb-8">
          <Suspense fallback={<div className="h-10" />}>
            <FilterBar categories={categories} paramName="category" />
          </Suspense>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <Link
              key={event.slug}
              href={`/events/${event.slug}`}
              className="group block border border-gray-200 rounded-2xl overflow-hidden hover:border-brand-purple/30 transition-colors bg-white shadow-sm hover:shadow-md shadow-black/5"
            >
              <div className="aspect-video relative">
                <Image
                  src={event.image}
                  alt=""
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-gray-900 group-hover:text-brand-purple">
                  {event.title}
                </h3>
                <p className="mt-2 text-gray-600 text-sm line-clamp-3">{event.shortDescription}</p>
                <p className="mt-3 text-gray-700 font-medium text-sm">{event.dateRange}</p>
                {event.location && (
                  <p className="text-gray-500 text-sm">{event.location}</p>
                )}
                <span className="mt-4 inline-flex h-10 px-4 items-center justify-center rounded-full border border-brand-purple text-brand-purple text-xs font-semibold uppercase tracking-wider">
                  Read more
                </span>
              </div>
            </Link>
          ))}
        </div>

        <section className="mt-20 pt-16 border-t border-gray-200">
          <h3 className="font-display text-xl font-bold text-gray-900">
            What&apos;s Blooming
          </h3>
          <p className="mt-2 text-gray-600">
            There&apos;s a fascinating story or two behind each flower. Find out what&apos;s
            currently in bloom and learn what makes it special!
          </p>
          <Link
            href="/learn"
            className="inline-block mt-4 text-brand-purple font-semibold hover:underline"
          >
            Find out more
          </Link>
        </section>

        <section className="mt-16 pt-16 border-t border-gray-200">
          <h2 className="font-display text-xl font-bold text-gray-900 mb-6">
            You may also enjoy these Attractions
          </h2>
          <ul className="space-y-3">
            {relatedAttractions.map((a) => (
              <li key={a.slug}>
                <Link href={`/attractions/${a.slug}`} className="text-brand-purple hover:underline font-medium">
                  {a.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-16 pt-16 border-t border-gray-200">
          <Link
            href="/tickets"
            className="inline-flex items-center justify-center h-12 px-8 bg-brand-purple text-white font-semibold hover:bg-brand-purple-light transition-colors"
          >
            Buy Tickets
          </Link>
        </div>
      </div>
    </>
  );
}
