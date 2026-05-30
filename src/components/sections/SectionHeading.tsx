import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      <h2 className="font-display text-2xl md:text-3xl font-bold text-sage-900">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-sage-600 max-w-2xl" style={align === "center" ? { marginLeft: "auto", marginRight: "auto" } : undefined}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
