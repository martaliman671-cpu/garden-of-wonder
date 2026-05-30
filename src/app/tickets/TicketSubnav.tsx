"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function TicketSubnav() {
  const pathname = usePathname();
  const isSgResident = pathname?.startsWith("/tickets/sg-resident");

  return (
    <nav className="border-t border-gray-700" aria-label="Ticket type">
      <div className="container-wide flex">
        <Link
          href="/tickets"
          className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
            !isSgResident
              ? "text-white border-white"
              : "text-white/80 hover:text-white border-transparent hover:border-white/50"
          }`}
        >
          Non-Resident Tickets
        </Link>
        <Link
          href="/tickets/sg-resident"
          className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
            isSgResident
              ? "text-white border-white"
              : "text-white/80 hover:text-white border-transparent hover:border-white/50"
          }`}
        >
          SG Resident Tickets
        </Link>
      </div>
    </nav>
  );
}
