export function HomeAppDownload() {
  return (
    <section className="py-16 md:py-24 bg-gray-100">
      <div className="container-wide">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-900">
              Download the Garden of Wonder Mobile App to enhance your Garden experience!
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="/visit"
              className="inline-flex items-center gap-2 h-12 px-6 bg-black text-white font-medium rounded-lg hover:bg-gray-800 transition-colors"
            >
              <span className="text-lg">▶</span>
              Download on the App Store
            </a>
            <a
              href="/visit"
              className="inline-flex items-center gap-2 h-12 px-6 bg-black text-white font-medium rounded-lg hover:bg-gray-800 transition-colors"
            >
              <span className="text-lg">▷</span>
              GET IT ON Google Play
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
