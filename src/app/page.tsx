import ArticleCard from "@/components/ArticleCard";
import VideoCard from "@/components/VideoCard";
import { sampleArticles, sampleVideos } from "@/data/sample";
import Link from "next/link";

export default function Home() {
  const featuredArticle = sampleArticles[0];
  const featuredVideo = sampleVideos[0];
  const latestArticles = sampleArticles.slice(1, 4);
  const latestVideos = sampleVideos.slice(1, 4);
  const moreArticles = sampleArticles.slice(4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured Article */}
          <div className="lg:col-span-2">
            <ArticleCard article={featuredArticle} variant="featured" />
          </div>

          {/* Sidebar - Latest Articles */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Latest</h2>
              <Link
                href="/articles"
                className="text-sm text-accent hover:underline"
              >
                View All
              </Link>
            </div>
            <div className="space-y-4">
              {latestArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  variant="compact"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">BooPicks Films</h2>
              <p className="mt-1 text-sm text-muted">
                オリジナル動画コンテンツ
              </p>
            </div>
            <Link
              href="/videos"
              className="text-sm font-medium text-accent hover:underline"
            >
              View All Videos
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Featured Video */}
            <div>
              <VideoCard video={featuredVideo} variant="featured" />
            </div>

            {/* Video List */}
            <div className="space-y-4">
              {latestVideos.map((video) => (
                <VideoCard key={video.id} video={video} variant="compact" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Featured Stories</h2>
          <Link
            href="/articles"
            className="text-sm font-medium text-accent hover:underline"
          >
            View All Articles
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sampleArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold">
              Stay Updated
            </h2>
            <p className="mt-4 text-gray-400">
              最新のカルチャー、デザイン、ライフスタイル情報をお届けします。
            </p>
            <form className="mt-8 flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="メールアドレスを入力"
                className="flex-1 px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-accent"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-accent text-white font-medium rounded-lg hover:bg-red-600 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* More Videos Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">More Videos</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sampleVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>
    </div>
  );
}
