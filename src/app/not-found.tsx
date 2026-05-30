import Link from "next/link";
import { siteMetadata } from "@/data/site";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
      <h1 className="font-display text-4xl font-bold text-sage-900">404</h1>
      <p className="mt-2 text-sage-600">This page could not be found.</p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-xl bg-forest-600 px-6 py-3 font-medium text-white hover:bg-forest-700"
      >
        Back to {siteMetadata.siteName}
      </Link>
    </div>
  );
}
