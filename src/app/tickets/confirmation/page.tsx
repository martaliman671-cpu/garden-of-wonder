"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTicketOrder } from "@/context/TicketOrderContext";

export default function TicketConfirmationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const { clearOrder, getOrderTotal, currency } = useTicketOrder();

  useEffect(() => {
    if (!orderId) {
      router.replace("/tickets");
      return;
    }
    clearOrder();
  }, [clearOrder, orderId, router]);

  if (!orderId) {
    return null;
  }

  const total = getOrderTotal();

  return (
    <div className="bg-gray-100 min-h-[50vh]">
      <div className="container-wide py-10 md:py-16">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 text-center space-y-4">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Thank you for your booking
          </h1>
          <p className="text-sm text-gray-600">
            Your visit to the Gardens has been confirmed. A confirmation email would
            normally be sent with your e-tickets.
          </p>
          <div className="inline-flex flex-col items-center justify-center rounded-xl bg-gray-50 border border-gray-200 px-6 py-4 space-y-1">
            <span className="text-xs uppercase tracking-wide text-gray-500">
              Booking reference
            </span>
            <span className="font-mono text-lg font-semibold text-gray-900">
              {orderId}
            </span>
            <span className="text-xs text-gray-500">
              Total paid: {currency} {total.toFixed(2)}
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center rounded-full border border-gray-300 px-5 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-50"
            >
              Print / Save
            </button>
            <button
              type="button"
              onClick={() => router.push("/")}
              className="inline-flex items-center justify-center rounded-full bg-forest-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-forest-700"
            >
              Back to home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

