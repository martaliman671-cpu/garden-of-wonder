"use client";

import { useState } from "react";

export function AlertBar() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="bg-red-600 text-white text-sm">
      <div className="container-wide flex items-center justify-between h-10 px-4 lg:px-8">
        <span>
          Garden Way Bridge construction in Q2 2026 – pedestrian access may be diverted.{" "}
          <a href="/visit" className="underline font-medium">View map</a>
        </span>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="p-1 hover:bg-white/20 rounded"
          aria-label="Dismiss"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
