import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import { sampleArticles } from "@/data/sample";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return sampleArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const article = sampleArticles.find((a) => a.slug === slug);

  if (!article) {
    return { title: "Article Not Found | BooPicks" };
  }

  return {
    title: `${article.title} | BooPicks`,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = sampleArticles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = sampleArticles
    .filter((a) => a.id !== article.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Image */}
      <div className="relative h-[50vh] md:h-[60vh]">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Article Header */}
        <header className="-mt-32 relative z-10 bg-white dark:bg-black rounded-t-2xl p-6 md:p-10">
          <Link
            href={`/category/${article.category.toLowerCase()}`}
            className="category-tag hover:underline"
          >
            {article.category}
          </Link>
          <h1 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            {article.title}
          </h1>
          <p className="mt-4 text-lg text-muted">{article.excerpt}</p>
          <div className="mt-6 flex items-center gap-4 text-sm text-muted border-t border-border pt-6">
            <span className="font-medium text-foreground">{article.author}</span>
            <span>·</span>
            <span>{article.date}</span>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>
        </header>

        {/* Article Content */}
        <div className="prose prose-lg dark:prose-invert max-w-none py-8 md:py-12">
          <p>
            これは記事のサンプルコンテンツです。実際のプロジェクトでは、CMSやデータベースから取得した記事本文がここに表示されます。
          </p>
          <p>
            Monocleのようなエディトリアルメディアでは、高品質な写真と洗練されたタイポグラフィが重要な要素となります。
            BooPicksは、動画と記事を融合させたハイブリッドメディアとして、新しいコンテンツ体験を提供します。
          </p>
          <h2>デザインの重要性</h2>
          <p>
            優れたデザインは、コンテンツの価値を最大限に引き出します。読者がストレスなく情報を消費できるよう、
            適切な余白、フォントサイズ、行間を設定することが重要です。
          </p>
          <p>
            また、レスポンシブデザインにより、デスクトップからモバイルまで、あらゆるデバイスで最適な読書体験を提供します。
          </p>
          <h2>コンテンツの多様性</h2>
          <p>
            BooPicksでは、テキスト記事だけでなく、動画コンテンツも充実しています。ドキュメンタリー、インタビュー、
            スタジオツアーなど、様々な形式で情報をお届けします。
          </p>
          <blockquote>
            「良いコンテンツとは、読者の人生に何かしらの価値を加えるものである。」
          </blockquote>
          <p>
            私たちは常に、読者にとって価値のあるコンテンツを追求し続けます。
          </p>
        </div>

        {/* Share */}
        <div className="border-t border-border py-8">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Share</span>
            <div className="flex gap-3">
              <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </button>
              <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </button>
              <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-bold mb-8">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedArticles.map((relatedArticle) => (
              <ArticleCard key={relatedArticle.id} article={relatedArticle} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
