import Link from "next/link";
import Image from "next/image";
import type { Promotion } from "@/types";

interface PromoCardProps {
  promo: Promotion;
}

export function PromoCard({ promo }: PromoCardProps) {
  return (
    <Link
      href={promo.ctaHref}
      className="group block rounded-3xl overflow-hidden bg-sage-100 border border-sage-200 hover:shadow-lg transition-all"
    >
      <div className="aspect-[4/3] relative">
        <Image
          src={promo.image}
          alt=""
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {promo.badge && (
          <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-forest-600 text-white text-sm font-medium">
            {promo.badge}
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-sage-900 group-hover:text-forest-600 transition-colors">
          {promo.title}
        </h3>
        <p className="mt-2 text-sage-600 text-sm">{promo.shortDescription}</p>
        <span className="mt-3 inline-block text-forest-600 font-medium text-sm">
          {promo.ctaLabel} →
        </span>
      </div>
    </Link>
  );
}
