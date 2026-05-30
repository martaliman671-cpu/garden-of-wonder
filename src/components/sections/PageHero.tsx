import Image from "next/image";
import { images } from "@/data/images";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image?: string;
  imageAlt?: string;
}

export function PageHero({
  title,
  subtitle,
  image = images.pageHeroAbout,
  imageAlt = "Garden view",
}: PageHeroProps) {
  return (
    <section className="relative h-[40vh] min-h-[280px] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-cover"
          sizes="100vw"
          unoptimized
        />
        <div className="absolute inset-0 bg-hero-overlay" />
      </div>
      <div className="relative h-full flex flex-col justify-end container-wide pb-10">
        <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-lg">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2 text-white/95 drop-shadow max-w-xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
