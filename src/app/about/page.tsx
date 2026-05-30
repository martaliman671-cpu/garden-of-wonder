import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Our Gardens' Story",
  description:
    "Learn about Garden of Wonder—our mission, history, and commitment to nature and sustainability.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Our Gardens' Story"
        subtitle="Our Story, Our History, Sustainability Efforts"
        image={images.pageHeroAbout}
        imageAlt="Our story"
      />

      <div className="container-wide py-16 md:py-24">
        <div className="max-w-3xl mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900">
            For everyone to own, enjoy and cherish
          </h2>
          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            Garden of Wonder is an independent organisation responsible for developing and
            managing one of the region&apos;s foremost garden destinations. The Gardens is led by
            a multidisciplinary team of professionals — landscape designers, horticulturists,
            engineers, and plant research experts — who work with a global network of plant
            sources to continuously curate and grow the Gardens.
          </p>
        </div>

        <section className="pt-16 border-t border-gray-200">
          <h2 className="font-display text-xl font-bold text-gray-900 mb-4">
            Experience the Gardens
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl">
            Discover the blend of nature and cutting-edge technology at Garden of Wonder.
          </p>
          <div className="aspect-video max-w-4xl rounded-lg overflow-hidden bg-gray-900">
            <iframe
              src="https://www.youtube.com/embed/KhK7hvfyJnI?rel=0"
              title="Garden of Wonder – Experience the Gardens"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </section>

        <section id="our-story" className="pt-16 mt-16 border-t border-gray-200">
          <h2 className="font-display text-xl font-bold text-gray-900 mb-4">Our Story</h2>
          <p className="text-gray-600 max-w-3xl">
            A showpiece of horticulture and garden artistry, presenting the plant kingdom in a
            whole new way for all to enjoy. Garden of Wonder was conceived to bring nature and
            innovation together in the heart of the city.
          </p>
        </section>

        <section id="our-history" className="pt-16 mt-16 border-t border-gray-200">
          <h2 className="font-display text-xl font-bold text-gray-900 mb-4">Our History</h2>
          <p className="text-gray-600 max-w-3xl">
            How we created a garden for the city. From concept to opening day, discover the
            journey behind one of the region&apos;s most ambitious horticultural projects.
          </p>
        </section>

        <section id="sustainability" className="pt-16 mt-16 border-t border-gray-200">
          <h2 className="font-display text-xl font-bold text-gray-900 mb-4">
            Sustainability Efforts
          </h2>
          <p className="text-gray-600 max-w-3xl">
            Get the insider knowledge on the secrets behind our unique design and innovative
            methods that increase energy efficiency. From solar canopies to rainwater harvesting,
            we&apos;re committed to a greener future.
          </p>
        </section>

        <section className="pt-16 mt-16 border-t border-gray-200">
          <h2 className="font-display text-xl font-bold text-gray-900 mb-6">
            Learn more about the Gardens
          </h2>
          <ul className="space-y-4">
            <li>
              <Link href="/about#our-story" className="text-brand-purple hover:underline font-medium">
                Our Story — A showpiece of horticulture and garden artistry for all to enjoy.
              </Link>
            </li>
            <li>
              <Link href="/about#our-history" className="text-brand-purple hover:underline font-medium">
                Our History — How we created a garden for the city.
              </Link>
            </li>
            <li>
              <Link href="/about#sustainability" className="text-brand-purple hover:underline font-medium">
                Sustainability Efforts — The secrets behind our unique, energy-efficient design.
              </Link>
            </li>
          </ul>
        </section>

        <div className="mt-16 pt-16 border-t border-gray-200">
          <Link
            href="/tickets"
            className="inline-flex items-center justify-center h-12 px-8 bg-brand-purple text-white font-semibold uppercase tracking-wider text-sm hover:bg-brand-purple-light transition-colors"
          >
            Buy Tickets
          </Link>
        </div>
      </div>
    </>
  );
}
