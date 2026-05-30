import { Button } from "@/components/ui/button";

interface CTASectionProps {
  title: string;
  description?: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CTASection({
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: CTASectionProps) {
  return (
    <section className="section-padding bg-forest-600 text-white">
      <div className="container-wide text-center">
        <h2 className="font-display text-3xl md:text-4xl font-bold">{title}</h2>
        {description && (
          <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto">
            {description}
          </p>
        )}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button
            href={primaryHref}
            className="!bg-white !text-forest-700 hover:!bg-sage-100"
          >
            {primaryLabel}
          </Button>
          {secondaryLabel && secondaryHref && (
            <Button
              href={secondaryHref}
              variant="outline"
              className="!border-white !text-white hover:!bg-white/20"
            >
              {secondaryLabel}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
