"use client";

import Link from "next/link";
import { useState } from "react";

const utilityLinks = [
  { label: "Be a Member", href: "/promotions" },
  { label: "View Promotions", href: "/promotions" },
  { label: "eShop", href: "/visit" },
  { label: "Book a Venue", href: "/contact" },
  { label: "Support Us", href: "/contact" },
];

export function UtilityBar() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="bg-black text-white text-sm">
      <div className="container-wide flex items-center justify-between h-9 px-4 lg:px-8">
        <div className="flex items-center gap-4 lg:gap-6">
          {utilityLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-white/80 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <Link href="/visit" className="hover:text-white/80 transition-colors">
            Member Login
          </Link>
          <button
            type="button"
            onClick={() => setSearchOpen(!searchOpen)}
            className="p-1 hover:text-white/80"
            aria-label="Search"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
