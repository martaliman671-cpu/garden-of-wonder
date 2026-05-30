"use client";

import { useState } from "react";
import type { FAQItem } from "@/types";
import { cn } from "@/lib/utils";

interface FAQAccordionProps {
  items: FAQItem[];
  category?: string;
}

export function FAQAccordion({ items, category }: FAQAccordionProps) {
  const filtered = category
    ? items.filter((i) => i.category === category)
    : items;
  const [openId, setOpenId] = useState<string | null>(filtered[0]?.id ?? null);

  return (
    <div className="divide-y divide-sage-200">
      {filtered.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full justify-between items-center py-5 text-left font-semibold text-sage-900 hover:text-forest-600 transition-colors"
              aria-expanded={isOpen}
              aria-controls={`faq-${item.id}`}
              id={`faq-btn-${item.id}`}
            >
              {item.question}
              <span
                className={cn(
                  "flex-shrink-0 ml-4 text-forest-600 transition-transform",
                  isOpen && "rotate-180"
                )}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </button>
            <div
              id={`faq-${item.id}`}
              role="region"
              aria-labelledby={`faq-btn-${item.id}`}
              className={cn("overflow-hidden transition-all", isOpen ? "visible" : "hidden")}
            >
              <p className="pb-5 text-sage-600">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
