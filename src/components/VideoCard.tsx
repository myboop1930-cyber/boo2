import Image from "next/image";
import Link from "next/link";

export interface Video {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  duration: string;
  date: string;
  thumbnail: string;
}

interface VideoCardProps {
  video: Video;
  variant?: "default" | "featured" | "compact";
}

function PlayIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

export default function VideoCard({ video, variant = "default" }: VideoCardProps) {
  if (variant === "featured") {
    return (
      <Link href={`/videos/${video.slug}`} className="group block video-card">
        <article className="relative overflow-hidden rounded-lg">
          <div className="aspect-video relative">
            <Image
              src={video.thumbnail}
              alt={video.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
            <div className="play-button">
              <PlayIcon className="w-8 h-8 text-foreground" />
            </div>
            <div className="absolute bottom-4 right-4 bg-black/80 text-white text-sm px-2 py-1 rounded">
              {video.duration}
            </div>
          </div>
          <div className="mt-4">
            <span className="category-tag">{video.category}</span>
            <h2 className="mt-2 text-xl md:text-2xl font-bold leading-tight group-hover:text-accent transition-colors">
              {video.title}
            </h2>
            <p className="mt-2 text-sm text-muted line-clamp-2">{video.description}</p>
            <p className="mt-2 text-xs text-muted">{video.date}</p>
          </div>
        </article>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link href={`/videos/${video.slug}`} className="group block video-card">
        <article className="flex gap-4">
          <div className="w-32 h-20 flex-shrink-0 relative rounded-lg overflow-hidden">
            <Image
              src={video.thumbnail}
              alt={video.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center">
                <PlayIcon className="w-4 h-4 text-foreground ml-0.5" />
              </div>
            </div>
            <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded">
              {video.duration}
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <span className="category-tag text-xs">{video.category}</span>
            <h3 className="mt-1 text-sm font-semibold leading-snug line-clamp-2 group-hover:text-accent transition-colors">
              {video.title}
            </h3>
            <p className="mt-1 text-xs text-muted">{video.date}</p>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link href={`/videos/${video.slug}`} className="group block video-card">
      <article>
        <div className="aspect-video relative rounded-lg overflow-hidden">
          <Image
            src={video.thumbnail}
            alt={video.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
          <div className="play-button">
            <PlayIcon className="w-6 h-6 text-foreground" />
          </div>
          <div className="absolute bottom-3 right-3 bg-black/80 text-white text-sm px-2 py-1 rounded">
            {video.duration}
          </div>
        </div>
        <div className="mt-4">
          <span className="category-tag">{video.category}</span>
          <h3 className="mt-2 text-lg font-semibold leading-snug group-hover:text-accent transition-colors line-clamp-2">
            {video.title}
          </h3>
          <p className="mt-2 text-sm text-muted line-clamp-2">{video.description}</p>
          <p className="mt-2 text-xs text-muted">{video.date}</p>
        </div>
      </article>
    </Link>
  );
}
