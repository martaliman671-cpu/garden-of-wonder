"use client";

import { useState } from "react";
import Link from "next/link";
import { siteMetadata } from "@/data/site";
import { AlertBar } from "./AlertBar";
import { UtilityBar } from "./UtilityBar";
import { MobileNav } from "./MobileNav";

const mainNav = [
  { label: "Our Gardens Story", href: "/about", children: true },
  { label: "Things to Do", href: "/attractions", children: true },
  { label: "Plan Your Visit", href: "/visit", children: true },
  { label: "Learn with Us", href: "/learn", children: true },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <AlertBar />
      <UtilityBar />
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
        <div className="container-wide">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link
              href="/"
              className="font-display font-bold text-xl md:text-2xl text-gray-900 tracking-tight"
            >
              {siteMetadata.siteName}
            </Link>

            <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Main">
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-2 py-2 text-gray-700 hover:text-gray-900 font-medium text-sm uppercase tracking-wider transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Link
                href="/visit"
                className="hidden md:inline-flex items-center justify-center h-11 px-6 bg-brand-purple text-white font-semibold text-sm uppercase tracking-wider hover:bg-brand-purple-light transition-colors"
              >
                Buy Tickets
              </Link>
              <button
                type="button"
                className="md:hidden p-2 text-gray-700 hover:text-gray-900"
                aria-label="Open menu"
                onClick={() => setMobileOpen(true)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      </header>
    </>
  );
}
