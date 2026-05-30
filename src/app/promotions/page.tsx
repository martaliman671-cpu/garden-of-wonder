import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { FilterBar } from "@/components/shared/FilterBar";
import { promotions } from "@/data";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Promotions",
  description:
    "Special deals and privileges at Garden of Wonder.",
};

const promoTypes = [
  { slug: "membership", label: "Membership Promotion" },
  { slug: "attraction", label: "Attraction Promotion" },
  { slug: "all", label: "All Promotions" },
];

export default function PromotionsPage() {
  return (
    <>
      <PageHero
        title="Promotions"
        subtitle="Special deals and privileges at Garden of Wonder."
        image={images.pageHeroPromo}
        imageAlt="Promotions"
      />

      <div className="container-wide py-16 md:py-24">
        <div className="max-w-3xl mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900">
            Special deals and privileges
          </h2>
          <p className="mt-6 text-lg text-gray-600">
            Enjoy special deals and privileges at Garden of Wonder. Do check back for more
            promotions and offers.
          </p>
        </div>

        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">
            Filter By — Promotion Type
          </p>
          <Suspense fallback={<div className="h-10" />}>
            <FilterBar categories={promoTypes} paramName="type" />
          </Suspense>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {promotions.map((promo) => (
            <Link
              key={promo.slug}
              href={promo.ctaHref}
              id={promo.slug}
              className="group block border border-gray-200 rounded-lg overflow-hidden hover:border-brand-purple/30 transition-colors scroll-mt-24"
            >
              <div className="aspect-video relative">
                <Image
                  src={promo.image}
                  alt=""
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                {promo.badge && (
                  <span className="absolute top-3 left-3 px-2 py-1 bg-brand-purple text-white text-xs font-semibold uppercase">
                    {promo.badge}
                  </span>
                )}
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-bold text-gray-900 group-hover:text-brand-purple">
                  {promo.title}
                </h3>
                <p className="mt-2 text-gray-600 text-sm">{promo.shortDescription}</p>
              </div>
            </Link>
          ))}
        </div>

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
