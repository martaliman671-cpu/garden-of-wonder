import Link from "next/link";
import { LogoIcon } from "@/components/ui/Icons";
import { siteMetadata } from "@/data/site";
import { TicketSubnav } from "./TicketSubnav";
import { TicketOrderProvider } from "@/context/TicketOrderContext";

export default function TicketsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <TicketOrderProvider>
      <div className="min-h-screen bg-gray-100">
        {/* Ticket portal header — dark grey, 1:1 reference */}
        <header className="bg-gray-800 text-white">
          <div className="container-wide">
            <div className="flex items-center justify-between h-14 md:h-16">
              <Link
                href="/"
                className="flex items-center gap-2 shrink-0"
                aria-label={`${siteMetadata.siteName} home`}
              >
                <LogoIcon className="h-9 w-auto" />
              </Link>
              <div className="flex items-center gap-4 md:gap-6">
                <span className="text-sm text-white/90">English / Singapore</span>
                <Link
                  href="/tickets/cart"
                  className="relative flex items-center justify-center w-9 h-9 rounded-full bg-red-600 text-white text-sm font-semibold"
                  aria-label="Cart, 0 items"
                >
                  0
                </Link>
              </div>
            </div>
          </div>
          <TicketSubnav />
        </header>
        <main>{children}</main>
      </div>
    </TicketOrderProvider>
  );
}
