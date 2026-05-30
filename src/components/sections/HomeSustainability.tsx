import Image from "next/image";
import Link from "next/link";
import { images } from "@/data/images";

/**
 * Секция «Secrets to Sustainability» как на GBB:
 * широкий баннер (небо + Supertrees), тёмный оверлей слева, кнопка FIND OUT MORE.
 */
export function HomeSustainability() {
  return (
    <section className="relative min-h-[320px] md:min-h-[380px] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0 contain-image">
        <Image
          src={images.sustainabilityBanner}
          alt=""
          fill
          className="object-cover object-right"
          sizes="100vw"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 from-0% via-black/40 via-40% to-transparent" />
      </div>
      <div className="relative z-10 container-wide py-12 md:py-16">
        <div className="max-w-md">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
            Secrets to Sustainability
          </h2>
          <p className="mt-4 text-white/95 text-base md:text-lg leading-relaxed">
            Discover the innovative thought behind our iconic architecture that continues to keep the
            Gardens sustainable!
          </p>
          <Link
            href="/about"
            className="inline-flex items-center justify-center h-12 px-6 mt-6 bg-brand-purple text-white font-semibold uppercase tracking-wider text-sm hover:bg-brand-purple-light transition-colors"
          >
            Find out more
          </Link>
        </div>
      </div>
    </section>
  );
}
