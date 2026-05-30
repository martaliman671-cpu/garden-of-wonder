"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { events } from "@/data";

export function HomeEventsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const step = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({ left: dir === "left" ? -step : step, behavior: "smooth" });
  };

  return (
    <section className="py-16 md:py-24 bg-brand-teal">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
              An event for every season
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => scroll("left")}
              className="p-2 border border-white text-white hover:bg-white/10 transition-colors"
              aria-label="Previous"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              className="p-2 border border-white text-white hover:bg-white/10 transition-colors"
              aria-label="Next"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <Link
              href="/events"
              className="inline-flex items-center justify-center h-11 px-6 border-2 border-white text-white font-semibold text-sm uppercase tracking-wider hover:bg-white hover:text-brand-teal transition-colors"
            >
              View all events
            </Link>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {events.map((event) => (
            <Link
              key={event.slug}
              href={`/events/${event.slug}`}
              className="flex-shrink-0 w-[280px] md:w-[320px] snap-start group"
            >
              <div className="aspect-[4/3] relative rounded-lg overflow-hidden bg-white/10">
                <Image
                  src={event.image}
                  alt=""
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="320px"
                />
              </div>
              <h3 className="mt-3 text-white font-semibold line-clamp-2">{event.title}</h3>
              <p className="mt-1 text-white/80 text-sm">{event.dateRange}</p>
              {event.location && (
                <p className="text-white/70 text-sm">{event.location}</p>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
