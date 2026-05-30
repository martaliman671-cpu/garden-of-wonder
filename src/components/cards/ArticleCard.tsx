import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/types";

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const href = `/learn/${article.slug}`;

  return (
    <Link
      href={href}
      className="group block rounded-3xl overflow-hidden bg-white border border-sage-100 hover:shadow-lg transition-all"
    >
      <div className="aspect-[16/10] relative">
        <Image
          src={article.image}
          alt=""
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-5">
        {article.readTime && (
          <span className="text-sm text-sage-500">{article.readTime}</span>
        )}
        <span className="text-sm font-medium text-forest-600 ml-2">{article.category}</span>
        <h3 className="font-display text-xl font-semibold mt-1 text-sage-900 group-hover:text-forest-600 transition-colors">
          {article.title}
        </h3>
        <p className="mt-2 text-sage-600 text-sm line-clamp-2">{article.shortDescription}</p>
        <span className="mt-3 inline-block text-forest-600 font-medium text-sm">
          {article.ctaLabel} →
        </span>
      </div>
    </Link>
  );
}
