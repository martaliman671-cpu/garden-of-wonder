"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTicketOrder } from "@/context/TicketOrderContext";

export default function TicketSummaryPage() {
  const router = useRouter();
  const { items, visitorType, currency, getOrderTotal, hasItems } = useTicketOrder();

  useEffect(() => {
    if (!hasItems()) {
      router.replace("/tickets/attractions");
    }
  }, [hasItems, router]);

  if (!hasItems()) {
    return null;
  }

  const total = getOrderTotal();

  const grouped = items.reduce<
    Record<
      string,
      {
        title: string;
        date: string;
        timeSlot?: string;
        lines: typeof items;
      }
    >
  >((acc, item) => {
    const key = `${item.attractionSlug}-${item.date}-${item.timeSlot ?? "any"}`;
    if (!acc[key]) {
      acc[key] = {
        title: item.attractionTitle,
        date: item.date,
        timeSlot: item.timeSlot,
        lines: [],
      };
    }
    acc[key].lines.push(item);
    return acc;
  }, {});

  const visitorLabel =
    visitorType === "sg-resident" ? "Singapore Resident" : "Non-Resident";

  return (
    <div className="bg-gray-100 min-h-[50vh]">
      <div className="container-wide py-10 md:py-16 space-y-8">
        <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Review your order
            </h1>
            <p className="text-gray-600 text-sm md:text-base">
              {visitorLabel} tickets — please check your attractions, dates and quantities
              before proceeding to payment.
            </p>
          </div>
          <button
            type="button"
            onClick={() => router.push("/tickets/attractions")}
            className="text-sm text-brand-purple font-medium hover:underline"
          >
            Edit selections
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {Object.entries(grouped).map(([key, group]) => (
              <div
                key={key}
                className="rounded-2xl bg-white shadow-sm border border-gray-100 p-5 md:p-6"
              >
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-3">
                  <div>
                    <h2 className="text-base md:text-lg font-semibold text-gray-900">
                      {group.title}
                    </h2>
                    <p className="text-sm text-gray-600">
                      {group.date}
                      {group.timeSlot ? ` • ${group.timeSlot}` : ""}
                    </p>
                  </div>
                </div>
                <div className="divide-y divide-gray-200">
                  {group.lines.map((line, index) => (
                    <div
                      key={`${line.attractionSlug}-${line.ticketType}-${index}`}
                      className="flex items-center justify-between py-2 text-sm"
                    >
                      <div className="flex items-center gap-2">
                        <span className="capitalize text-gray-800">{line.ticketType}</span>
                        <span className="text-gray-500">× {line.quantity}</span>
                      </div>
                      <div className="font-semibold text-gray-900">
                        {currency} {(line.price * line.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <aside className="lg:col-span-1">
            <div className="rounded-2xl bg-white shadow-sm border border-gray-100 p-5 md:p-6 space-y-4">
              <h2 className="text-lg font-semibold text-gray-900">Order summary</h2>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Tickets total</span>
                <span className="font-semibold text-gray-900">
                  {currency} {total.toFixed(2)}
                </span>
              </div>
              <p className="text-xs text-gray-500">
                Prices are in Singapore Dollars (SGD). Final amount may vary slightly with
                payment provider fees.
              </p>
              <button
                type="button"
                onClick={() => router.push("/tickets/checkout")}
                className="w-full inline-flex items-center justify-center rounded-full bg-forest-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-forest-700"
              >
                Proceed to payment
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

