import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { InfoTile } from "@/components/cards/InfoTile";
import { EventCard } from "@/components/cards/EventCard";
import { events } from "@/data";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);
  if (!event) return { title: "Event" };
  return {
    title: event.title,
    description: event.shortDescription,
  };
}

export async function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);
  if (!event) notFound();

  const related = events
    .filter((e) => e.slug !== slug && e.category === event.category)
    .slice(0, 3);

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Calendar of Events", href: "/events" },
          { label: event.title },
        ]}
      />
      <section className="relative h-[50vh] min-h-[360px] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={event.image}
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
            {event.dateRange}
          </span>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
            {event.title}
          </h1>
        </div>
      </section>

      <div className="container-wide section-padding">
        <div className="max-w-3xl">
          <h2 className="font-display text-xl font-semibold text-gray-900">
            About This Event
          </h2>
          <p className="mt-4 text-gray-700 text-lg leading-relaxed">
            {event.fullDescription}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
          <InfoTile title="Date" value={event.dateRange} />
          {event.location && (
            <InfoTile title="Location" value={event.location} />
          )}
        </div>

        {event.schedule && event.schedule.length > 0 && (
          <div className="mt-12">
            <h2 className="font-display text-xl font-semibold text-gray-900">
              Schedule
            </h2>
            <ul className="mt-4 space-y-2">
              {event.schedule.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-700">
                  <span className="text-brand-purple font-medium">{i + 1}.</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-12 rounded-2xl bg-gray-50 border border-gray-200 p-6">
          <h2 className="font-display text-lg font-semibold text-gray-900">
            What to Expect
          </h2>
          <p className="mt-2 text-gray-700">
            Come prepared for the weather and wear comfortable shoes. We recommend
            booking in advance for popular events. Some experiences may have age
            or capacity restrictions—check the event details when booking.
          </p>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-xl font-semibold text-gray-900 mb-6">
              Related Events
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {related.map((e) => (
                <EventCard key={e.slug} event={e} />
              ))}
            </div>
          </div>
        )}

        <div className="mt-16 flex flex-wrap gap-4">
          <Link
            href="/tickets"
            className="inline-flex items-center justify-center h-12 px-6 bg-brand-purple text-white font-semibold hover:bg-brand-purple-light"
          >
            Get Tickets
          </Link>
          <Link
            href="/events"
            className="inline-flex items-center justify-center h-12 px-6 border-2 border-gray-900 text-gray-900 font-semibold hover:bg-gray-900 hover:text-white transition-colors"
          >
            View All Events
          </Link>
        </div>
      </div>
    </>
  );
}
