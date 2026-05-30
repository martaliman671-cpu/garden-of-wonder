import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { formatDate } from "@/lib/utils";
import { articles } from "@/data";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { title: "Article" };
  return {
    title: article.title,
    description: article.shortDescription,
  };
}

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = articles
    .filter((a) => a.slug !== slug && a.category === article.category)
    .slice(0, 3);

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Learn with Us", href: "/learn" },
          { label: article.title },
        ]}
      />
      <section className="relative h-[40vh] min-h-[280px] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={article.image}
            alt=""
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-hero-overlay" />
        </div>
        <div className="relative h-full flex flex-col justify-end container-wide pb-10">
          {article.category && (
            <span className="text-white/90 text-sm font-medium uppercase tracking-wider">
              {article.category}
            </span>
          )}
          <h1 className="font-display text-3xl md:text-4xl font-bold text-white drop-shadow-lg mt-1">
            {article.title}
          </h1>
        </div>
      </section>
      <article className="container-wide py-16 md:py-24">
        <header className="max-w-3xl">
          <div className="flex gap-4 text-gray-500 text-sm">
            {article.publishedAt && (
              <time dateTime={article.publishedAt}>
                {formatDate(article.publishedAt)}
              </time>
            )}
            {article.readTime && <span>{article.readTime}</span>}
          </div>
        </header>
        <div className="mt-10 max-w-none">
          <p className="text-lg text-gray-700 leading-relaxed">
            {article.fullDescription}
          </p>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-xl font-semibold text-gray-900 mb-6">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {related.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
        )}

        <div className="mt-16 flex flex-wrap gap-4">
          <Link
            href="/learn"
            className="inline-flex items-center justify-center h-12 px-6 bg-brand-purple text-white font-semibold hover:bg-brand-purple-light"
          >
            Back to Learn
          </Link>
          <Link
            href="/visit"
            className="inline-flex items-center justify-center h-12 px-6 border-2 border-gray-900 text-gray-900 font-semibold hover:bg-gray-900 hover:text-white transition-colors"
          >
            Plan Your Visit
          </Link>
        </div>
      </article>
    </>
  );
}
