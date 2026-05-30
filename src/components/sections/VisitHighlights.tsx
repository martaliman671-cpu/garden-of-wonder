import Link from "next/link";

interface Highlight {
  title: string;
  description: string;
  href: string;
  icon?: string;
}

interface VisitHighlightsProps {
  highlights: Highlight[];
}

export function VisitHighlights({ highlights }: VisitHighlightsProps) {
  return (
    <section className="section-padding">
      <div className="container-wide">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {highlights.map((h, i) => (
            <Link
              key={i}
              href={h.href}
              className="block p-6 rounded-3xl bg-sage-50 hover:bg-sage-100 transition-colors border border-sage-100"
            >
              <h3 className="font-display font-semibold text-lg text-sage-900">
                {h.title}
              </h3>
              <p className="mt-2 text-sage-600">{h.description}</p>
              <span className="mt-3 inline-block text-forest-600 font-medium">
                Learn more →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
