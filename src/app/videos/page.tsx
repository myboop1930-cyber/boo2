import VideoCard from "@/components/VideoCard";
import { sampleVideos } from "@/data/sample";

export const metadata = {
  title: "Videos | BooPicks",
  description: "BooPicks Filmsのオリジナル動画コンテンツ。ドキュメンタリー、インタビュー、スタジオツアーなど。",
};

export default function VideosPage() {
  const featuredVideo = sampleVideos[0];
  const otherVideos = sampleVideos.slice(1);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold">BooPicks Films</h1>
          <p className="mt-2 text-lg text-muted">
            オリジナル動画コンテンツ
          </p>
        </div>

        {/* Featured Video */}
        <div className="mb-12">
          <VideoCard video={featuredVideo} variant="featured" />
        </div>

        {/* Videos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {otherVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </div>
  );
}
