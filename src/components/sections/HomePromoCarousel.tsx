"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { promotions } from "@/data";

export function HomePromoCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const step = scrollRef.current.clientWidth * 0.6;
    scrollRef.current.scrollBy({ left: dir === "left" ? -step : step, behavior: "smooth" });
  };

  return (
    <section className="py-16 md:py-24 bg-brand-teal">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
            Fresh deals are calling
          </h2>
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
              href="/promotions"
              className="inline-flex items-center justify-center h-11 px-6 border-2 border-white text-white font-semibold text-sm uppercase tracking-wider hover:bg-white hover:text-brand-teal transition-colors"
            >
              View All Promotions
            </Link>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {promotions.map((promo) => (
            <Link
              key={promo.slug}
              href={promo.ctaHref}
              className="flex-shrink-0 w-[300px] md:w-[340px] snap-start rounded-lg overflow-hidden group bg-white shadow-md hover:shadow-lg transition-shadow"
            >
              {promo.promotionType && (
                <div className="bg-brand-purple-dark px-3 py-2 text-white text-xs font-semibold uppercase tracking-wide">
                  {promo.promotionType}
                </div>
              )}
              <div className="aspect-[4/3] relative overflow-hidden contain-image min-w-0">
                <Image
                  src={promo.image}
                  alt=""
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="340px"
                  unoptimized
                />
              </div>
              <div className="p-4 bg-white">
                <h3 className="font-semibold text-gray-900">{promo.title}</h3>
                {promo.dateRange && (
                  <p className="mt-2 flex items-center gap-2 text-gray-500 text-sm">
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {promo.dateRange}
                  </p>
                )}
                {promo.location && (
                  <p className="mt-1 flex items-center gap-2 text-gray-500 text-sm">
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {promo.location}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
