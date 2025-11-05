import Link from 'next/link';
import Image from 'next/image';
import { Clock, User, Calendar } from 'lucide-react';
import { formatDate, formatRelativeTime } from '@/lib/utils';
import type { ArticleWithAuthor } from '@/lib/types';

interface ArticleCardProps {
  article: ArticleWithAuthor;
  featured?: boolean;
}

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const imageUrl = article.featured_image_url || '/images/placeholder.jpg';

  if (featured) {
    return (
      <Link href={`/article/${article.slug}`} className="group">
        <div className="relative overflow-hidden rounded-lg">
          <div className="aspect-[16/9] relative">
            <Image
              src={imageUrl}
              alt={article.title}
              fill
              className="object-cover transition-transform group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              {article.category && (
                <span className="inline-block px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full mb-3">
                  {article.category}
                </span>
              )}
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 line-clamp-2">
                {article.title}
              </h2>
              {article.excerpt && (
                <p className="text-gray-200 line-clamp-2 mb-3">{article.excerpt}</p>
              )}
              <div className="flex items-center gap-4 text-sm text-gray-300">
                {article.author_name && (
                  <span className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {article.author_name}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {formatRelativeTime(article.published_at || article.created_at)}
                </span>
                {article.reading_time && (
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {article.reading_time} min read
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/article/${article.slug}`} className="group">
      <article className="bg-card rounded-lg overflow-hidden border hover:shadow-lg transition-shadow">
        <div className="aspect-[16/9] relative overflow-hidden">
          <Image
            src={imageUrl}
            alt={article.title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="p-4">
          {article.category && (
            <span className="inline-block px-2 py-1 bg-secondary text-xs font-semibold rounded-full mb-2">
              {article.category}
            </span>
          )}
          <h3 className="text-lg font-bold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {article.title}
          </h3>
          {article.excerpt && (
            <p className="text-sm text-muted-foreground line-clamp-3 mb-3">
              {article.excerpt}
            </p>
          )}
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            {article.author_name && (
              <span className="flex items-center gap-1">
                <User className="h-3 w-3" />
                {article.author_name}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {formatRelativeTime(article.published_at || article.created_at)}
            </span>
            {article.reading_time && (
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {article.reading_time}m
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
