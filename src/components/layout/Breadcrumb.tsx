import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="container-wide py-4">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-sage-600">
        <li>
          <Link href="/" className="hover:text-forest-600 transition-colors">
            Home
          </Link>
        </li>
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2">
            <span aria-hidden className="text-sage-400">
              /
            </span>
            {item.href && i < items.length - 1 ? (
              <Link href={item.href} className="hover:text-forest-600 transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-sage-900 font-medium" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
