import ArticleCard from "@/components/ArticleCard";
import { sampleArticles } from "@/data/sample";

export const metadata = {
  title: "Articles | BooPicks",
  description: "最新の記事をお届けします。カルチャー、デザイン、ビジネス、テクノロジー、ライフスタイル。",
};

export default function ArticlesPage() {
  const featuredArticle = sampleArticles[0];
  const otherArticles = sampleArticles.slice(1);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold">Articles</h1>
          <p className="mt-2 text-lg text-muted">
            カルチャー、デザイン、ライフスタイルの最新情報
          </p>
        </div>

        {/* Featured Article */}
        <div className="mb-12">
          <ArticleCard article={featuredArticle} variant="featured" />
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {otherArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </div>
  );
}
