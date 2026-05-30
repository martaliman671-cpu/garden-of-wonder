import Image from "next/image";
import Link from "next/link";
import { images } from "@/data/images";

export function HomeHero() {
  return (
    <section className="relative min-h-[85vh] max-h-[90vh] flex items-end overflow-hidden isolate">
      <div className="absolute inset-0 z-0 min-w-0 min-h-0">
        <Image
          src={images.hero}
          alt="Garden of Wonder – Where Wonder Blooms"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/40" aria-hidden />
      </div>
      <div className="relative z-10 w-full container-wide pb-12 md:pb-20 pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="text-white text-lg md:text-xl font-medium tracking-wide">
              Where Wonder Blooms
            </p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mt-2 leading-tight">
              Garden of
              <br />
              <span className="font-extrabold">Wonder</span>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-white/95 backdrop-blur-sm p-6 md:p-8 text-gray-900 max-w-md shadow-xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-900">
                Garden of <span className="block">Wonder</span>
              </h2>
              <p className="mt-4 text-gray-700 text-base md:text-lg leading-relaxed">
                Beauty abounds in the Gardens. Beyond the flora and fauna that you&apos;ll find here,
                admire the Gardens&apos; iconic structures – architectural marvels that reimagine
                nature with artistic finesse.
              </p>
              <Link
                href="/attractions"
                className="inline-flex items-center justify-center mt-4 w-full md:w-auto min-h-[48px] px-6 bg-brand-purple text-white font-semibold hover:bg-brand-purple-light transition-colors"
              >
                Explore Attractions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
