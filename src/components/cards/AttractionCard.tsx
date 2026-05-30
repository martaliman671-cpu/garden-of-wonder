import Link from "next/link";
import Image from "next/image";
import type { Attraction } from "@/types";

interface AttractionCardProps {
  attraction: Attraction;
  variant?: "default" | "featured";
}

export function AttractionCard({ attraction, variant = "default" }: AttractionCardProps) {
  const href = `/attractions/${attraction.slug}`;

  if (variant === "featured") {
    return (
      <Link
        href={href}
        className="group block rounded-3xl overflow-hidden bg-sage-100 shadow-lg hover:shadow-xl transition-shadow"
      >
        <div className="aspect-[16/10] relative">
          <Image
            src={attraction.image}
            alt=""
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <span className="text-sm font-medium text-white/90">{attraction.category}</span>
            <h3 className="font-display text-2xl font-bold mt-1">{attraction.title}</h3>
            <p className="mt-2 text-white/95 line-clamp-2">{attraction.shortDescription}</p>
            <span className="mt-3 inline-block font-medium text-white underline decoration-2 underline-offset-2">
              {attraction.ctaLabel} →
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
      <div className="aspect-[4/3] relative">
        <Image
          src={attraction.image}
          alt=""
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-5">
        <span className="text-sm font-medium text-forest-600">{attraction.category}</span>
        <h3 className="font-display text-xl font-semibold mt-1 text-sage-900 group-hover:text-forest-600 transition-colors">
          {attraction.title}
        </h3>
        <p className="mt-2 text-sage-600 text-sm line-clamp-2">{attraction.shortDescription}</p>
        <span className="mt-3 inline-block text-forest-600 font-medium text-sm">
          {attraction.ctaLabel} →
        </span>
      </div>
    </Link>
  );
}
