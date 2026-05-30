import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Buy Tickets",
  description:
    "Book your visit. Non-Resident and Singapore Resident tickets.",
};

/* Purple floral/leaf pattern for ticket cards — 1:1 reference */
function CardPattern({ id }: { id: string }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full object-cover opacity-20"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <pattern id={id} x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
          <circle cx="12" cy="12" r="8" fill="white" opacity="0.15" />
          <circle cx="42" cy="42" r="6" fill="white" opacity="0.1" />
          <path d="M30 5 Q35 15 30 25 Q25 15 30 5" fill="white" opacity="0.12" />
          <path d="M50 30 Q58 38 50 46 Q42 38 50 30" fill="white" opacity="0.1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

export default function TicketsPage() {
  return (
    <div className="bg-gray-100 min-h-[60vh]">
      <div className="container-wide py-10 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
          {/* Left card: NON- RESIDENT */}
          <Link
            href="/tickets/attractions?type=non-resident"
            className="group relative flex flex-col items-center justify-center min-h-[280px] md:min-h-[320px] rounded-2xl overflow-hidden bg-brand-purple hover:bg-brand-purple-dark transition-colors"
          >
            <div className="absolute inset-0 bg-brand-purple group-hover:bg-brand-purple-dark transition-colors" />
            <CardPattern id="ticket-floral-non" />
            <span className="relative text-white font-bold text-2xl md:text-3xl uppercase tracking-wide text-center px-6">
              NON- RESIDENT
            </span>
          </Link>

          {/* Right card: SINGAPORE RESIDENT + description */}
          <Link
            href="/tickets/attractions?type=sg-resident"
            className="group relative flex flex-col items-center justify-start min-h-[280px] md:min-h-[320px] rounded-2xl overflow-hidden bg-brand-purple hover:bg-brand-purple-dark transition-colors text-left"
          >
            <div className="absolute inset-0 bg-brand-purple group-hover:bg-brand-purple-dark transition-colors" />
            <CardPattern id="ticket-floral-sg" />
            <div className="relative flex flex-col items-center justify-start pt-10 md:pt-12 px-6 pb-8">
              <span className="text-white font-bold text-2xl md:text-3xl uppercase tracking-wide text-center">
                SINGAPORE RESIDENT
              </span>
              <p className="mt-4 text-white text-sm leading-relaxed opacity-95 max-w-md text-center">
                Singapore Resident refers to Singapore citizens, permanent residents and individuals living in Singapore on valid passes such as employment pass, work permit and dependent pass. Please note that identification checks will be carried out during admission.
              </p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
