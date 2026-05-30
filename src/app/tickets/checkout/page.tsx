"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTicketOrder } from "@/context/TicketOrderContext";
import { simulatePayment } from "@/utils/paymentStub";

export default function TicketCheckoutPage() {
  const router = useRouter();
  const { hasItems, getOrderTotal, currency } = useTicketOrder();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!hasItems()) {
      router.replace("/tickets");
    }
  }, [hasItems, router]);

  if (!hasItems()) {
    return null;
  }

  const total = getOrderTotal();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name || !email) {
      setError("Please enter your name and email.");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await simulatePayment();
      router.push(`/tickets/confirmation?orderId=${encodeURIComponent(result.id)}`);
    } catch {
      setError("Payment provider coming soon. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-100 min-h-[50vh]">
      <div className="container-wide py-10 md:py-16">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 space-y-6">
          <header>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Checkout
            </h1>
            <p className="text-sm text-gray-600">
              Enter your contact details and confirm your payment. Payment is simulated
              for this demo.
            </p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-forest-500 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-forest-500 bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Payment method
              </label>
              <select
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm bg-white focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-forest-500"
                defaultValue="card"
              >
                <option value="card">Credit / Debit card (simulated)</option>
                <option value="wallet">Digital wallet (coming soon)</option>
              </select>
              <p className="mt-1 text-xs text-gray-500">
                Payments are not processed in this demo. You will see a confirmation
                screen only.
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-gray-200 pt-4">
              <div className="text-sm text-gray-700">
                Total:{" "}
                <span className="font-semibold">
                  {currency} {total.toFixed(2)}
                </span>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center rounded-full bg-forest-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-forest-700 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Processing..." : "Confirm & pay"}
              </button>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}

