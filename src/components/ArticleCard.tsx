import Image from "next/image";
import Link from "next/link";

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
}

interface ArticleCardProps {
  article: Article;
  variant?: "default" | "featured" | "compact";
}

export default function ArticleCard({ article, variant = "default" }: ArticleCardProps) {
  if (variant === "featured") {
    return (
      <Link href={`/articles/${article.slug}`} className="group block">
        <article className="relative overflow-hidden rounded-lg">
          <div className="aspect-video relative">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <span className="category-tag text-accent">{article.category}</span>
            <h2 className="mt-2 text-2xl md:text-3xl font-bold leading-tight group-hover:text-accent transition-colors">
              {article.title}
            </h2>
            <p className="mt-2 text-sm text-gray-300 line-clamp-2">{article.excerpt}</p>
            <div className="mt-4 flex items-center gap-4 text-sm text-gray-400">
              <span>{article.author}</span>
              <span>·</span>
              <span>{article.date}</span>
              <span>·</span>
              <span>{article.readTime}</span>
            </div>
          </div>
        </article>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link href={`/articles/${article.slug}`} className="group block">
        <article className="flex gap-4">
          <div className="w-24 h-24 flex-shrink-0 relative rounded-lg overflow-hidden">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="flex-1 min-w-0">
            <span className="category-tag">{article.category}</span>
            <h3 className="mt-1 text-sm font-semibold leading-snug line-clamp-2 group-hover:text-accent transition-colors">
              {article.title}
            </h3>
            <p className="mt-1 text-xs text-muted">{article.date}</p>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link href={`/articles/${article.slug}`} className="group block">
      <article>
        <div className="aspect-4-3 relative rounded-lg overflow-hidden">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="mt-4">
          <span className="category-tag">{article.category}</span>
          <h3 className="mt-2 text-lg font-semibold leading-snug group-hover:text-accent transition-colors line-clamp-2">
            {article.title}
          </h3>
          <p className="mt-2 text-sm text-muted line-clamp-2">{article.excerpt}</p>
          <div className="mt-3 flex items-center gap-3 text-xs text-muted">
            <span>{article.author}</span>
            <span>·</span>
            <span>{article.date}</span>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
