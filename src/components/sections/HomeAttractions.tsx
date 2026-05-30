import Link from "next/link";
import Image from "next/image";
import { attractions } from "@/data";

const homeSlugs = ["childrens-garden", "cloud-canopy", "floral-fantasy", "bloom-dome", "supertree-grove"];
const homeAttractions = homeSlugs
  .map((slug) => attractions.find((a) => a.slug === slug))
  .filter(Boolean) as typeof attractions;

/**
 * Сетка аттракций как на GBB: один большой блок слева (Active Garden),
 * Cloud Forest + Floral Fantasy сверху справа, Flower Dome на всю ширину справа,
 * Supertree Grove + карточка «View other Attractions» внизу.
 */
export function HomeAttractions() {
  const [active, cloud, floral, flowerDome, supertree] = homeAttractions;

  return (
    <>
      <section className="relative py-12 md:py-16 overflow-hidden bg-brand-purple-dark isolate">
        <div className="relative container-wide text-center">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Where Wonder Blooms
          </h2>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white overflow-hidden">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900">
                Garden of <span className="block">Wonder</span>
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-gray-600 text-lg leading-relaxed">
                Beauty abounds in the Gardens. Beyond the flora and fauna that you&apos;ll find here,
                admire the Gardens&apos; iconic structures – architectural marvels that reimagine
                nature with artistic finesse.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 min-w-0">
            {active && (
              <Link
                href={`/attractions/${active.slug}`}
                className="md:row-span-2 relative block aspect-[4/5] md:aspect-auto md:min-h-[340px] rounded-lg overflow-hidden group min-w-0 contain-image"
              >
                <Image
                  src={active.image}
                  alt={active.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white">
                  <h3 className="font-display text-lg md:text-2xl font-bold">{active.title}</h3>
                </div>
              </Link>
            )}

            {cloud && (
              <Link
                href={`/attractions/${cloud.slug}`}
                className="relative block aspect-[16/10] rounded-lg overflow-hidden group min-w-0 contain-image"
              >
                <Image
                  src={cloud.image}
                  alt={cloud.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="font-display font-bold">{cloud.title}</h3>
                </div>
              </Link>
            )}

            {floral && (
              <Link
                href={`/attractions/${floral.slug}`}
                className="relative block aspect-[16/10] rounded-lg overflow-hidden group min-w-0 contain-image"
              >
                <Image
                  src={floral.image}
                  alt={floral.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="font-display font-bold">{floral.title}</h3>
                </div>
              </Link>
            )}

            {flowerDome && (
              <Link
                href={`/attractions/${flowerDome.slug}`}
                className="md:col-span-2 relative block aspect-[16/10] rounded-lg overflow-hidden group min-w-0 contain-image"
              >
                <Image
                  src={flowerDome.image}
                  alt={flowerDome.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 66vw"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="font-display font-bold">{flowerDome.title}</h3>
                </div>
              </Link>
            )}

            {supertree && (
              <Link
                href={`/attractions/${supertree.slug}`}
                className="relative block aspect-[16/10] rounded-lg overflow-hidden group min-w-0 contain-image"
              >
                <Image
                  src={supertree.image}
                  alt={supertree.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="font-display font-bold">{supertree.title}</h3>
                </div>
              </Link>
            )}

            <Link
              href="/attractions"
              className="md:col-span-2 flex items-center justify-center min-h-[120px] md:min-h-[140px] rounded-lg bg-brand-purple-dark hover:bg-brand-purple transition-colors text-white font-semibold text-lg px-6 py-4"
            >
              View other Attractions &gt;
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
