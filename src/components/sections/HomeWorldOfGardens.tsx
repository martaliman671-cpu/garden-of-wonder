import Link from "next/link";

const stats = [
  {
    title: "Traveller's Choice",
    value: "Cloud Forest, Flower Dome, Floral Fantasy, OCBC Skyway, Supertree Grove & Supertree Observatory",
    sub: "Tripadvisor 2025",
    icon: "map",
    href: "/attractions",
  },
  {
    title: "Over 115 million",
    value: "visitors to date",
    sub: null,
    icon: "visitors",
    href: "/about",
  },
  {
    title: "Top 10",
    value: "most Instagrammable places in Singapore",
    sub: "Timeout",
    icon: "phone",
    href: "/visit",
  },
  {
    title: "Over 1.5 million plants",
    value: "from around the world",
    sub: null,
    icon: "leaf",
    href: "/learn",
  },
];

const Icon = ({ name }: { name: string }) => {
  const className = "w-10 h-10 text-amber-400 flex-shrink-0";
  if (name === "map")
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    );
  if (name === "visitors")
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    );
  if (name === "phone")
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    );
  if (name === "leaf")
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    );
  return null;
};

export function HomeWorldOfGardens() {
  return (
    <section className="py-16 md:py-24 bg-brand-purple-dark">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              A world of <span className="font-extrabold">gardens for all</span>
            </h2>
            <p className="mt-4 text-white/90 text-lg leading-relaxed">
              Discover this horticultural treasure trove with something for everyone! Set in the
              heart of Singapore&apos;s downtown, Gardens by the Bay is home to a diverse collection of
              over 1.5 million plants that hail from every continent except Antarctica.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <Link
                  key={i}
                  href={stat.href}
                  className="border-l border-white/20 pl-6 flex flex-col gap-2 hover:border-amber-400/40 transition-colors"
                >
                  <Icon name={stat.icon} />
                  <p className="text-amber-400 font-semibold text-sm uppercase tracking-wider">
                    {stat.title}
                  </p>
                  <p className="text-white font-semibold">{stat.value}</p>
                  {stat.sub && (
                    <p className="text-white/70 text-sm">{stat.sub}</p>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
