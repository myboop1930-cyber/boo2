import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import VideoCard from "@/components/VideoCard";
import { sampleVideos } from "@/data/sample";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return sampleVideos.map((video) => ({
    slug: video.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const video = sampleVideos.find((v) => v.slug === slug);

  if (!video) {
    return { title: "Video Not Found | BooPicks" };
  }

  return {
    title: `${video.title} | BooPicks Films`,
    description: video.description,
  };
}

export default async function VideoPage({ params }: PageProps) {
  const { slug } = await params;
  const video = sampleVideos.find((v) => v.slug === slug);

  if (!video) {
    notFound();
  }

  const relatedVideos = sampleVideos
    .filter((v) => v.id !== video.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-black">
      {/* Video Player Area */}
      <div className="relative aspect-video max-h-[80vh] bg-gray-900">
        <Image
          src={video.thumbnail}
          alt={video.title}
          fill
          className="object-cover opacity-50"
          priority
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <button className="group flex flex-col items-center gap-4">
            <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
              <svg className="w-10 h-10 md:w-12 md:h-12 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <span className="text-white text-sm font-medium opacity-80">Click to play</span>
          </button>
        </div>
        <div className="absolute bottom-4 right-4 bg-black/80 text-white text-sm px-3 py-1.5 rounded">
          {video.duration}
        </div>
      </div>

      {/* Video Info */}
      <div className="bg-white dark:bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link
            href={`/category/${video.category.toLowerCase()}`}
            className="category-tag hover:underline"
          >
            {video.category}
          </Link>
          <h1 className="mt-4 text-3xl md:text-4xl font-bold">{video.title}</h1>
          <p className="mt-4 text-lg text-muted">{video.description}</p>
          <div className="mt-6 flex items-center gap-4 text-sm text-muted">
            <span>{video.date}</span>
            <span>·</span>
            <span>{video.duration}</span>
          </div>

          {/* Video Description */}
          <div className="mt-8 prose prose-lg dark:prose-invert max-w-none">
            <p>
              このビデオでは、{video.title}について深く掘り下げます。
              私たちの取材チームが現場に赴き、リアルな声を集めました。
            </p>
            <p>
              BooPicksでは、単なるニュースではなく、物語として情報をお届けします。
              映像の力を通じて、視聴者の皆さまに新しい発見と感動をお届けすることを目指しています。
            </p>
          </div>

          {/* Share */}
          <div className="mt-8 border-t border-border pt-8">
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
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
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
        </div>

        {/* Related Videos */}
        <section className="bg-gray-50 dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h2 className="text-2xl font-bold mb-8">Related Videos</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedVideos.map((relatedVideo) => (
                <VideoCard key={relatedVideo.id} video={relatedVideo} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
