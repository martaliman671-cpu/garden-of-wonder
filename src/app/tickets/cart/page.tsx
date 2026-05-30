import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cart",
  description: "Your ticket cart.",
};

export default function TicketCartPage() {
  return (
    <div className="bg-gray-100 min-h-[40vh]">
      <div className="container-wide py-10 md:py-16">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Your cart</h1>
        <p className="text-gray-600 mb-6">0 items</p>
        <Link
          href="/tickets"
          className="text-brand-purple font-medium hover:underline"
        >
          ← Back to tickets
        </Link>
      </div>
    </div>
  );
}
