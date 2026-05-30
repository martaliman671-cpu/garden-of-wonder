import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

interface HeroProps {
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export function Hero({
  title,
  subtitle,
  image,
  imageAlt,
  ctaLabel,
  ctaHref = "/visit",
  secondaryCtaLabel,
  secondaryCtaHref,
}: HeroProps) {
  return (
    <section className="relative h-[70vh] min-h-[420px] max-h-[900px] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
      </div>
      <div className="relative h-full flex flex-col justify-end container-wide pb-12 md:pb-16">
        <div className="max-w-2xl">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white drop-shadow-lg">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 text-lg md:text-xl text-white/95 drop-shadow max-w-xl">
              {subtitle}
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-4">
            {ctaLabel && (
              <Button href={ctaHref} variant="primary" size="lg">
                {ctaLabel}
              </Button>
            )}
            {secondaryCtaLabel && secondaryCtaHref && (
              <Button href={secondaryCtaHref} variant="outline" size="lg" className="!text-white !border-white hover:!bg-white/20">
                {secondaryCtaLabel}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
