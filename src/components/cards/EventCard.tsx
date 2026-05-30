import Link from "next/link";
import Image from "next/image";
import type { Event } from "@/types";

interface EventCardProps {
  event: Event;
  variant?: "default" | "featured";
}

export function EventCard({ event, variant = "default" }: EventCardProps) {
  const href = `/events/${event.slug}`;

  if (variant === "featured") {
    return (
      <Link
        href={href}
        className="group block rounded-3xl overflow-hidden bg-sage-100 shadow-lg hover:shadow-xl transition-shadow"
      >
        <div className="aspect-[16/9] relative">
          <Image
            src={event.image}
            alt=""
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 66vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 text-sm font-medium text-sage-800">
            {event.dateRange}
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <h3 className="font-display text-2xl font-bold">{event.title}</h3>
            <p className="mt-2 text-white/95 line-clamp-2">{event.shortDescription}</p>
            <span className="mt-3 inline-block font-medium text-white underline decoration-2 underline-offset-2">
              {event.ctaLabel} →
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className="group block rounded-3xl overflow-hidden bg-white border border-sage-100 hover:shadow-lg transition-all"
    >
      <div className="aspect-[3/2] relative">
        <Image
          src={event.image}
          alt=""
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute top-3 left-3 px-2 py-1 rounded-lg bg-white/95 text-xs font-medium text-sage-800">
          {event.dateRange}
        </div>
      </div>
      <div className="p-5">
        <span className="text-sm font-medium text-forest-600">{event.category}</span>
        <h3 className="font-display text-xl font-semibold mt-1 text-sage-900 group-hover:text-forest-600 transition-colors">
          {event.title}
        </h3>
        <p className="mt-2 text-sage-600 text-sm line-clamp-2">{event.shortDescription}</p>
        <span className="mt-3 inline-block text-forest-600 font-medium text-sm">
          {event.ctaLabel} →
        </span>
      </div>
    </Link>
  );
}
