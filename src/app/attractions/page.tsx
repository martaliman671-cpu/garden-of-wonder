import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { attractions } from "@/data";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Attractions",
  description:
    "Explore our conservatories, gardens, and outdoor spaces—from cloud forests to meadows.",
};

const conservatories = attractions.filter((a) => a.category === "conservatories");
const outdoor = attractions.filter((a) => a.category === "outdoor");

export default function AttractionsPage() {
  return (
    <>
      <PageHero
        title="Explore the Gardens"
        subtitle="Conservatories, outdoor gardens, and iconic experiences."
        image={images.pageHeroAttractions}
        imageAlt="Gardens"
      />
      <div className="container-wide py-16 md:py-24">
        <div className="max-w-3xl mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900">
            Reimagine Nature
          </h2>
          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            Wonder blooms at Garden of Wonder. Invigorate your senses with our towering vertical
            gardens, spectacular conservatories, and iconic cooled domes — engineering and
            architectural marvels that enable plants from around the world to thrive.
          </p>
        </div>

        <div className="space-y-10 md:space-y-12">
          {conservatories.map((a) => (
            <article
              key={a.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-white rounded-2xl shadow-md shadow-black/5 overflow-hidden"
            >
              <div className="lg:col-span-5 relative aspect-[4/3]">
                <Image
                  src={a.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
              <div className="lg:col-span-7 p-6 md:p-8">
                <h3 className="font-display text-2xl md:text-3xl font-bold text-gray-900">
                  {a.title}
                </h3>
                <p className="mt-4 text-gray-600 leading-relaxed text-base md:text-lg">
                  {a.shortDescription}
                </p>
                {a.visitorInfo?.duration && (
                  <p className="mt-4 text-gray-700 font-medium">
                    Suggested visit: {a.visitorInfo.duration}
                  </p>
                )}
                <Link
                  href={`/attractions/${a.slug}`}
                  className="inline-flex mt-6 h-12 px-6 bg-brand-purple text-white font-semibold items-center justify-center hover:bg-brand-purple-light transition-colors rounded-full text-sm uppercase tracking-wider"
                >
                  Read more
                </Link>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-20 pt-16 border-t border-gray-200">
          <h2 className="font-display text-2xl font-bold text-gray-900">
            Bask in the great outdoors
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl">
            Enjoy fun under the sun for the whole family in the expansive outdoor gardens! Take a
            meandering stroll through themed gardens, discover the Heritage Garden, and have a
            splashing good time with your little ones at the Children&apos;s Garden.
          </p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {outdoor.map((a) => (
              <Link
                key={a.slug}
                href={`/attractions/${a.slug}`}
                className="block group bg-white rounded-2xl shadow-md shadow-black/5 overflow-hidden border border-gray-100 hover:border-brand-purple/40 transition-colors"
              >
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    src={a.image}
                    alt=""
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold text-gray-900 group-hover:text-brand-purple">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 line-clamp-3">
                    {a.shortDescription}
                  </p>
                  <span className="inline-flex mt-4 text-sm font-semibold text-brand-purple group-hover:underline">
                    Read more
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-20 pt-16 border-t border-gray-200">
          <h2 className="font-display text-xl font-bold text-gray-900 mb-6">
            Learn more about the Gardens
          </h2>
          <ul className="space-y-4">
            <li>
              <Link href="/about" className="text-brand-purple hover:underline font-medium">
                Our Story — A showpiece of horticulture and garden artistry for all to enjoy.
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-brand-purple hover:underline font-medium">
                Our History — How we created a garden for the city.
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-brand-purple hover:underline font-medium">
                Sustainability Efforts — The secrets behind our unique, energy-efficient design.
              </Link>
            </li>
          </ul>
        </section>

        <div className="mt-16 p-6 bg-gray-100 rounded-lg text-sm text-gray-700">
          <strong>Notice.</strong> Please view the{" "}
          <Link href="/visit" className="text-brand-purple hover:underline">
            Opening Hours page
          </Link>{" "}
          for the latest updates on our Attractions&apos; operating hours and closure dates.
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
