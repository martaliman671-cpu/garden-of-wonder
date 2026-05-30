import Link from "next/link";
import Image from "next/image";
import { images } from "@/data/images";
import { LocationPinIcon, ClockIcon } from "@/components/ui/Icons";

export function HomeSeeYou() {
  return (
    <section className="relative min-h-[480px] max-h-[70vh] flex items-end overflow-hidden">
      <div className="absolute inset-0 min-w-0 min-h-0 contain-image">
        <Image
          src={images.seeYou}
          alt="See you at the Gardens"
          fill
          className="object-cover"
          sizes="100vw"
          unoptimized
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>
      <div className="relative w-full container-wide py-16">
        <div className="max-w-md bg-gray-900/80 backdrop-blur-sm p-8 text-white">
          <h2 className="font-display text-2xl font-bold">See you at the Gardens!</h2>
          <div className="mt-4 flex items-start gap-3">
            <LocationPinIcon className="w-5 h-5 flex-shrink-0 mt-0.5 text-white" />
            <div>
              <p className="font-medium">18 Marina Gardens Drive</p>
              <p className="text-white/90">Singapore 018953</p>
              <Link
                href="/visit#getting-here"
                className="inline-block mt-2 text-white underline underline-offset-2 hover:no-underline"
              >
                Directions &amp; Parking &gt;
              </Link>
            </div>
          </div>
          <div className="mt-6 flex items-start gap-3">
            <ClockIcon className="w-5 h-5 flex-shrink-0 mt-0.5 text-white" />
            <div className="text-sm">
              <p>Flower Dome: 9.00am – 9.00pm daily</p>
              <p>Cloud Forest: 9.00am – 9.00pm daily</p>
              <Link href="/visit" className="inline-block mt-2 underline underline-offset-2 hover:no-underline">
                See all opening times &gt;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
