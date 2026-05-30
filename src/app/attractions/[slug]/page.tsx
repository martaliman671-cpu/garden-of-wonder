import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { InfoTile } from "@/components/cards/InfoTile";
import { AttractionCard } from "@/components/cards/AttractionCard";
import { attractions } from "@/data";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const attraction = attractions.find((a) => a.slug === slug);
  if (!attraction) return { title: "Attraction" };
  return {
    title: attraction.title,
    description: attraction.shortDescription,
  };
}

export async function generateStaticParams() {
  return attractions.map((a) => ({ slug: a.slug }));
}

export default async function AttractionDetailPage({ params }: Props) {
  const { slug } = await params;
  const attraction = attractions.find((a) => a.slug === slug);
  if (!attraction) notFound();

  const related = attractions
    .filter((a) => a.slug !== slug && a.category === attraction.category)
    .slice(0, 3);

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Things to Do", href: "/attractions" },
          { label: attraction.title },
        ]}
      />
      <section className="relative h-[50vh] min-h-[360px] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={attraction.image}
            alt=""
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-hero-overlay" />
        </div>
        <div className="relative h-full flex flex-col justify-end container-wide pb-10">
          <span className="text-white/90 text-sm font-medium">
            {attraction.category}
          </span>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
            {attraction.title}
          </h1>
        </div>
      </section>

      <div className="container-wide section-padding">
        <div className="max-w-3xl">
          <h2 className="font-display text-xl font-semibold text-gray-900">
            Overview
          </h2>
          <p className="mt-4 text-gray-700 text-lg leading-relaxed">
            {attraction.fullDescription}
          </p>
        </div>

        <div className="mt-12">
          <h2 className="font-display text-xl font-semibold text-gray-900">
            Highlights
          </h2>
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {attraction.highlights.map((h, i) => (
              <li key={i} className="flex items-center gap-2 text-gray-700">
                <span className="text-brand-purple">✓</span> {h}
              </li>
            ))}
          </ul>
        </div>

        {attraction.visitorInfo && (
          <div className="mt-12">
            <h2 className="font-display text-xl font-semibold text-gray-900">
              Visitor Information
            </h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {attraction.visitorInfo.bestTime && (
                <InfoTile
                  title="Best time to visit"
                  value={attraction.visitorInfo.bestTime}
                />
              )}
              {attraction.visitorInfo.duration && (
                <InfoTile
                  title="Suggested duration"
                  value={attraction.visitorInfo.duration}
                />
              )}
              {attraction.visitorInfo.accessibility && (
                <InfoTile
                  title="Accessibility"
                  value={attraction.visitorInfo.accessibility}
                />
              )}
            </div>
          </div>
        )}

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-xl font-semibold text-gray-900 mb-6">
              Related Attractions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {related.map((a) => (
                <AttractionCard key={a.slug} attraction={a} />
              ))}
            </div>
          </div>
        )}

        <div className="mt-16 flex flex-wrap gap-4">
          <Link
            href="/tickets"
            className="inline-flex items-center justify-center h-12 px-6 bg-brand-purple text-white font-semibold hover:bg-brand-purple-light"
          >
            Buy Tickets
          </Link>
          <Link
            href="/attractions"
            className="inline-flex items-center justify-center h-12 px-6 border-2 border-gray-900 text-gray-900 font-semibold hover:bg-gray-900 hover:text-white transition-colors"
          >
            View All Attractions
          </Link>
        </div>
      </div>
    </>
  );
}
