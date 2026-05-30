import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Plan Your Visit",
  description:
    "Opening hours, tickets, how to get here, accessibility, and visitor tips for Garden of Wonder.",
};

const quickLinks = [
  {
    title: "Opening Hours & Closures",
    description: "Everything you need to know to make the most of your trip.",
    primary: "View Opening Hours",
    primaryHref: "/visit#hours",
    secondary: "View Closure dates",
    secondaryHref: "/visit#closures",
  },
  {
    title: "Getting Here & Parking",
    description: "Find out how you can get to the Gardens.",
    primary: "View Getting Here",
    primaryHref: "/visit#getting-here",
  },
];

export default function VisitPage() {
  return (
    <>
      <PageHero
        title="Plan your visit"
        subtitle="Opening hours, getting here, and everything you need for your trip."
        image={images.pageHeroVisit}
        imageAlt="Plan your visit"
      />

      <div className="container-wide py-16 md:py-24">
        <div className="max-w-3xl mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900">
            There&apos;s so much to see and do at the Gardens
          </h2>
          <p className="mt-6 text-lg text-gray-600">
            Here&apos;s some essential information to help plan your trip.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {quickLinks.map((card) => (
            <div
              key={card.title}
              className="border border-gray-200 rounded-lg p-8 hover:border-brand-purple/30 transition-colors"
            >
              <p className="text-sm font-semibold uppercase tracking-wider text-gray-500">
                {card.title}
              </p>
              <p className="mt-3 text-gray-700">{card.description}</p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href={card.primaryHref}
                  className="text-brand-purple font-semibold hover:underline"
                >
                  {card.primary}
                </Link>
                {card.secondary && card.secondaryHref && (
                  <Link
                    href={card.secondaryHref}
                    className="text-brand-purple font-semibold hover:underline"
                  >
                    {card.secondary}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        <h2 className="font-display text-2xl font-bold text-gray-900 mb-8">
          Essential Information
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
          <Link
            href="/visit#facilities"
            className="p-6 border border-gray-200 rounded-lg hover:border-brand-purple/30"
          >
            <p className="font-semibold text-gray-900">Amenities & Services</p>
          </Link>
          <Link
            href="/visit#map"
            className="p-6 border border-gray-200 rounded-lg hover:border-brand-purple/30"
          >
            <p className="font-semibold text-gray-900">Gardens Map</p>
          </Link>
          <Link
            href="/faq"
            className="p-6 border border-gray-200 rounded-lg hover:border-brand-purple/30"
          >
            <p className="font-semibold text-gray-900">Information Guides</p>
          </Link>
        </div>

        <section className="py-12 border-t border-gray-200">
          <h3 className="font-display text-xl font-bold text-gray-900">
            Explore the Gardens
          </h3>
          <p className="mt-2 text-gray-600">
            Planning your next trip? Here are itineraries around some of our popular spots.
          </p>
          <Link
            href="/attractions"
            className="inline-block mt-4 text-brand-purple font-semibold hover:underline"
          >
            View itineraries
          </Link>
        </section>

        <section className="py-12 border-t border-gray-200 mt-12">
          <h3 className="font-display text-xl font-bold text-gray-900 mb-4">
            See the Gardens in action
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl">
            Watch how visitors experience our conservatories and outdoor spaces.
          </p>
          <div className="aspect-video max-w-4xl rounded-lg overflow-hidden bg-gray-900">
            <iframe
              src="https://www.youtube.com/embed/INWhMRYZTAY?rel=0"
              title="Garden of Wonder – Walking Tour"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </section>

        <section className="py-12 border-t border-gray-200 mt-12">
          <h3 className="font-display text-xl font-bold text-gray-900">
            Download the Garden of Wonder Mobile App to enhance your Garden experience!
          </h3>
          <Link
            href="/contact"
            className="inline-block mt-4 text-brand-purple font-semibold hover:underline"
          >
            Learn more
          </Link>
        </section>

        <section id="hours" className="pt-16 mt-16 border-t border-gray-200">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-8">
            Opening Hours & Closures
          </h2>
          <div className="space-y-8">
            <div>
              <h4 className="font-semibold text-gray-900">Outdoor Gardens</h4>
              <p className="mt-1 text-gray-700">Daily: 5:00am – 2:00am</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900">Cloud Canopy</h4>
              <p className="mt-1 text-gray-700">
                Daily: 9:00am – 9:00pm (Last admission: 8:00pm)
              </p>
              <p className="mt-1 text-sm text-gray-600">
                Closed once a month for maintenance.{" "}
                <Link href="/visit#closures" className="text-brand-purple hover:underline">
                  View closure dates
                </Link>
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900">Bloom Dome</h4>
              <p className="mt-1 text-gray-700">
                Daily: 9:00am – 9:00pm (Last admission: 8:30pm)
              </p>
              <p className="mt-1 text-sm text-gray-600">
                Closed once a month for maintenance.{" "}
                <Link href="/visit#closures" className="text-brand-purple hover:underline">
                  View closure dates
                </Link>
              </p>
            </div>
          </div>
        </section>

        <section id="getting-here" className="pt-16 mt-16 border-t border-gray-200">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">
            Getting Here & Parking
          </h2>
          <p className="text-gray-700 mb-2">
            Garden of Wonder, 18 Marina Gardens Drive, Singapore 018953.
          </p>
          <p className="text-gray-700">
            The Gardens are well served by public transport. The nearest MRT station is a short
            walk away. Parking is available on-site; fees apply. Bicycle racks are provided
            free of charge.
          </p>
          <Link
            href="/contact"
            className="inline-block mt-4 text-brand-purple font-semibold hover:underline"
          >
            Directions & Parking
          </Link>
        </section>

        <section id="facilities" className="pt-16 mt-16 border-t border-gray-200">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">
            Amenities & Services
          </h2>
          <ul className="space-y-2 text-gray-700">
            <li>Visitor center & ticketing</li>
            <li>Restrooms & baby-changing facilities</li>
            <li>Wheelchair rental (subject to availability)</li>
            <li>Cafés & kiosks</li>
            <li>Gift shop</li>
          </ul>
        </section>

        <section id="map" className="pt-16 mt-16 border-t border-gray-200">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">
            Gardens Map
          </h2>
          <div className="aspect-video max-w-3xl rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-500">
            Map placeholder — integrate your map here
          </div>
        </section>

        <section id="closures" className="pt-16 mt-16 border-t border-gray-200">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">
            Closure Dates
          </h2>
          <p className="text-gray-700">
            Conservatories are closed once a month for maintenance. Only one cooled conservatory
            is closed at a time. Check back for the latest closure dates or contact us.
          </p>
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
