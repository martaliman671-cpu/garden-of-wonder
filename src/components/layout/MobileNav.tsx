"use client";

import Link from "next/link";
import { navigation } from "@/data/navigation";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-white md:hidden"
      role="dialog"
      aria-label="Mobile navigation"
    >
      <div className="flex flex-col h-full pt-20 pb-8 px-6 overflow-y-auto">
        <nav className="flex flex-col gap-1">
          {navigation.map((item) => (
            <div key={item.href} className="border-b border-sage-100 py-3">
              <Link
                href={item.href}
                className="font-display font-semibold text-lg text-sage-900 hover:text-forest-600 block"
                onClick={onClose}
              >
                {item.label}
              </Link>
              {item.children && (
                <ul className="mt-2 pl-4 space-y-1">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        className="text-sage-600 hover:text-forest-600"
                        onClick={onClose}
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </nav>
        <button
          type="button"
          onClick={onClose}
          className="mt-auto pt-6 text-sage-500 hover:text-sage-700"
          aria-label="Close menu"
        >
          Close menu
        </button>
      </div>
    </div>
  );
}
