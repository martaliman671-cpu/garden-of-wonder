"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { attractions } from "@/data";
import { useTicketOrder } from "@/context/TicketOrderContext";
import { getTicketPrice, type TicketCategory } from "@/data/ticketPricing";

type SelectionFormState = {
  attractionSlug: string;
  date: string;
  timeSlot: string;
  quantities: Record<TicketCategory, number>;
};

const timeSlots = ["10:00–12:00", "12:00–14:00", "14:00–16:00", "16:00–18:00"];

export default function TicketAttractionsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const type = searchParams.get("type");
  const { visitorType, setVisitorType, addOrUpdateItem, hasItems, getOrderTotal } =
    useTicketOrder();

  const effectiveVisitorType = useMemo(() => {
    if (type === "sg-resident") return "sg-resident" as const;
    if (type === "non-resident") return "non-resident" as const;
    return null;
  }, [type]);

  useEffect(() => {
    if (!effectiveVisitorType) {
      router.replace("/tickets");
      return;
    }

    if (visitorType !== effectiveVisitorType) {
      setVisitorType(effectiveVisitorType);
    }
  }, [effectiveVisitorType, router, setVisitorType, visitorType]);

  const [activeForm, setActiveForm] = useState<SelectionFormState | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleOpenForm = (slug: string) => {
    setError(null);
    setActiveForm({
      attractionSlug: slug,
      date: "",
      timeSlot: timeSlots[0],
      quantities: {
        adult: 1,
        child: 0,
        senior: 0,
      },
    });
  };

  const handleQuantityChange = (category: TicketCategory, delta: number) => {
    if (!activeForm) return;
    setActiveForm({
      ...activeForm,
      quantities: {
        ...activeForm.quantities,
        [category]: Math.max(0, activeForm.quantities[category] + delta),
      },
    });
  };

  const handleSave = () => {
    if (!activeForm || !effectiveVisitorType) return;

    if (!activeForm.date) {
      setError("Please select a visit date.");
      return;
    }

    const totalQty = Object.values(activeForm.quantities).reduce((sum, q) => sum + q, 0);
    if (totalQty === 0) {
      setError("Please add at least one ticket.");
      return;
    }

    const attraction = attractions.find((a) => a.slug === activeForm.attractionSlug);
    if (!attraction) {
      setError("Unknown attraction.");
      return;
    }

    (Object.entries(activeForm.quantities) as [TicketCategory, number][]).forEach(
      ([category, qty]) => {
        if (qty <= 0) return;
        const price = getTicketPrice(effectiveVisitorType, activeForm.attractionSlug, category);
        if (price == null) return;

        addOrUpdateItem({
          attractionSlug: activeForm.attractionSlug,
          attractionTitle: attraction.title,
          date: activeForm.date,
          timeSlot: activeForm.timeSlot,
          ticketType: category,
          quantity: qty,
          price,
        });
      }
    );

    setActiveForm(null);
    setError(null);
  };

  const titlePrefix =
    effectiveVisitorType === "sg-resident" ? "Singapore Resident" : "Non-Resident";

  return (
    <div className="bg-gray-100 min-h-[50vh]">
      <div className="container-wide py-10 md:py-16 space-y-8 md:space-y-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              {titlePrefix} — Select attractions
            </h1>
            <p className="text-gray-600">
              Choose the conservatories and experiences you want to visit, then select your
              date, time slot, and ticket quantities.
            </p>
          </div>
          <Link href="/tickets" className="text-sm text-brand-purple font-medium hover:underline">
            ← Change visitor type
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {attractions.slice(0, 8).map((attraction) => (
            <button
              key={attraction.slug}
              type="button"
              onClick={() => handleOpenForm(attraction.slug)}
              className="relative flex flex-col text-left rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="relative h-40 w-full">
                <Image
                  src={attraction.image}
                  alt={attraction.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 25vw"
                  unoptimized
                />
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h2 className="font-display text-base font-semibold text-gray-900 mb-1">
                  {attraction.title}
                </h2>
                <p className="text-xs text-gray-600 line-clamp-3 mb-3">
                  {attraction.shortDescription}
                </p>
                <span className="mt-auto inline-flex items-center text-sm font-semibold text-brand-purple">
                  Select tickets
                </span>
              </div>
            </button>
          ))}
        </div>

        {activeForm && (
          <div className="mt-6 rounded-2xl bg-white shadow-md p-6 md:p-8 border border-gray-100">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-1">
                  Ticket details
                </h2>
                <p className="text-sm text-gray-600">
                  Select your visit date, preferred time slot and ticket quantities.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveForm(null)}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                Close
              </button>
            </div>

            {error && <p className="text-sm text-red-600 mb-3">{error}</p>}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Visit date
                </label>
                <input
                  type="date"
                  value={activeForm.date}
                  onChange={(e) =>
                    setActiveForm((prev) => (prev ? { ...prev, date: e.target.value } : prev))
                  }
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-forest-500 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Time slot (optional)
                </label>
                <select
                  value={activeForm.timeSlot}
                  onChange={(e) =>
                    setActiveForm((prev) =>
                      prev ? { ...prev, timeSlot: e.target.value } : prev
                    )
                  }
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-forest-500 bg-white"
                >
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {(["adult", "child", "senior"] as TicketCategory[]).map((category) => (
                <div
                  key={category}
                  className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 flex items-center justify-between"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900 capitalize">
                      {category}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleQuantityChange(category, -1)}
                      className="w-7 h-7 flex items-center justify-center rounded-full border border-gray-300 text-gray-700 hover:bg-gray-100"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-sm font-semibold">
                      {activeForm.quantities[category]}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleQuantityChange(category, 1)}
                      className="w-7 h-7 flex items-center justify-center rounded-full border border-gray-300 text-gray-700 hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center justify-center rounded-full bg-brand-purple px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-purple-dark"
              >
                Save selection
              </button>
              <p className="text-sm text-gray-600">
                You can adjust your selections later on the review screen.
              </p>
            </div>
          </div>
        )}

        <div className="mt-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-t border-gray-200 pt-6">
          <div className="text-sm text-gray-600">
            {hasItems()
              ? `Current order total: SGD ${getOrderTotal().toFixed(2)}`
              : "No tickets added yet."}
          </div>
          <button
            type="button"
            disabled={!hasItems()}
            onClick={() => router.push("/tickets/summary")}
            className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold shadow-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed bg-forest-600 text-white hover:bg-forest-700"
          >
            Continue to review
          </button>
        </div>
      </div>
    </div>
  );
}
