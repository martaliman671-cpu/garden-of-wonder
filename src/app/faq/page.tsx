import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { faqItems } from "@/data";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about visiting Garden of Wonder—hours, tickets, accessibility, and more.",
};

export default function FAQPage() {
  return (
    <>
      <PageHero title="FAQ" subtitle="Visit & practical information." image={images.pageHeroFaq} imageAlt="FAQ" />
      <div className="container-wide py-16 md:py-24">
        <h2 className="font-display text-2xl font-bold text-gray-900 mb-8">
          Visit & Practical Info
        </h2>
        <div className="max-w-3xl">
          <FAQAccordion items={faqItems} />
        </div>
        <div className="mt-16 pt-16 border-t border-gray-200 flex flex-wrap gap-6">
          <Link
            href="/visit"
            className="text-brand-purple font-semibold hover:underline"
          >
            Opening hours &amp; getting here &rarr;
          </Link>
          <Link
            href="/contact"
            className="text-brand-purple font-semibold hover:underline"
          >
            Contact Us &rarr;
          </Link>
        </div>
        <div className="mt-8">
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
