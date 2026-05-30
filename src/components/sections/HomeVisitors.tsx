import Image from "next/image";
import Link from "next/link";
import { images } from "@/data/images";

const visitorImages = [
  images.visitor1,
  images.visitor2,
  images.visitor3,
  images.visitor4,
  images.visitor5,
  images.visitor6,
  images.visitor7,
  images.visitor8,
  images.visitor9,
];

const testimonials = [
  {
    title: "Absolutely incredible place, beautiful and spectacular",
    body: "A must-visit for both nature lovers and photographers. The exhibits keep it fresh and exciting.",
    author: "Visitor, Tripadvisor",
  },
  {
    title: "Green and clean place to visit in Singapore",
    body: "A great place to spend the day with family. Well maintained and full of surprises.",
    author: "Visitor, Tripadvisor",
  },
  {
    title: "A breathtaking blend of nature and technology",
    body: "Incredible. The plant life is lush and diverse. Loved the futuristic vibe.",
    author: "Visitor, Tripadvisor",
  },
];

export function HomeVisitors() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container-wide text-center">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900">
          From our <span className="font-extrabold">Visitors</span>
        </h2>
        <p className="mt-4 text-gray-600 max-w-xl mx-auto">
          #gardensbythebay and share your Gardens moments with us on Instagram!
        </p>
        <Link
          href="/visit"
          className="inline-block mt-2 text-brand-purple font-semibold hover:underline"
        >
          Share your photos &rarr;
        </Link>

        <div className="mt-12 grid grid-cols-3 gap-3 md:gap-4 min-w-0">
          {visitorImages.map((src, i) => (
            <Link
              key={i}
              href="/visit"
              className="aspect-square relative rounded-lg overflow-hidden bg-gray-100 block group min-w-0 contain-image"
            >
              <Image
                src={src}
                alt=""
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 33vw, 33vw"
                unoptimized
              />
            </Link>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white border-t-2 border-b-2 border-brand-purple/30 rounded-lg p-6 text-left shadow-sm">
              <div className="flex gap-0.5 text-brand-purple mb-3" aria-hidden>
                {[1, 2, 3, 4, 5].map((j) => (
                  <svg key={j} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <h3 className="font-semibold text-gray-900">{t.title}</h3>
              <p className="mt-2 text-gray-600 text-sm">{t.body}</p>
              <p className="mt-3 text-gray-500 text-xs">{t.author}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-2 mt-8" role="tablist" aria-label="Testimonials">
          <span className="w-2.5 h-2.5 rounded-full bg-gray-900" aria-current="true" />
          <span className="w-2.5 h-2.5 rounded-full border-2 border-gray-400 bg-transparent" />
        </div>
      </div>
    </section>
  );
}
