"use client";

import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

interface FilterBarProps {
  categories: { slug: string; label: string }[];
  paramName?: string;
}

export function FilterBar({
  categories,
  paramName = "category",
}: FilterBarProps) {
  const searchParams = useSearchParams();
  const current = searchParams.get(paramName) ?? "";

  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
      <a
        href="?"
        className={cn(
          "px-4 py-2 rounded-full text-sm font-medium transition-colors",
          !current
            ? "bg-brand-purple text-white"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
        )}
      >
        All
      </a>
      {categories.map((cat) => (
        <a
          key={cat.slug}
          href={`?${paramName}=${encodeURIComponent(cat.slug)}`}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-medium transition-colors",
            current === cat.slug
              ? "bg-brand-purple text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          )}
        >
          {cat.label}
        </a>
      ))}
    </div>
  );
}
