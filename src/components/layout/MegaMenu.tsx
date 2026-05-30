"use client";

import Link from "next/link";
import { navigation } from "@/data/navigation";

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MegaMenu({ isOpen, onClose }: MegaMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      className="absolute left-0 right-0 top-full z-40 bg-white/98 backdrop-blur border-b border-sage-200 shadow-lg"
      role="dialog"
      aria-label="Navigation menu"
    >
      <div className="container-wide py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {navigation.map((item) => (
            <div key={item.href}>
              <Link
                href={item.href}
                className="font-display font-semibold text-forest-700 hover:text-forest-600 block mb-3"
                onClick={onClose}
              >
                {item.label}
              </Link>
              {item.children && (
                <ul className="space-y-2">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        className="text-sage-700 hover:text-forest-600 transition-colors"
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
        </div>
      </div>
    </div>
  );
}
