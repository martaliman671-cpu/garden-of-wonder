"use client";

const GBB_OFFICIAL_VIDEO_ID = "cY5kmQZ8Qqg";

export function HomeVideo() {
  return (
    <section className="py-16 md:py-24 bg-gray-900" aria-labelledby="video-heading">
      <div className="container-wide">
        <div className="max-w-5xl mx-auto">
          <h2
            id="video-heading"
            className="font-display text-2xl md:text-4xl font-bold text-white text-center mb-3"
          >
            Experience the Gardens
          </h2>
          <p className="text-white/80 text-center mb-10 text-lg max-w-2xl mx-auto">
            Discover the blend of nature and cutting-edge technology — where wonder blooms.
          </p>
          <div className="aspect-video w-full rounded-xl overflow-hidden bg-black shadow-2xl">
            <iframe
              src={`https://www.youtube.com/embed/${GBB_OFFICIAL_VIDEO_ID}?rel=0&modestbranding=1`}
              title="Gardens by the Bay – Experience the Gardens"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
