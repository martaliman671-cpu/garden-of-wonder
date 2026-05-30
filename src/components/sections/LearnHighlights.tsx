import { ArticleCard } from "@/components/cards/ArticleCard";
import type { Article } from "@/types";

interface LearnHighlightsProps {
  articles: Article[];
}

export function LearnHighlights({ articles }: LearnHighlightsProps) {
  return (
    <section className="section-padding bg-sage-50">
      <div className="container-wide">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}
