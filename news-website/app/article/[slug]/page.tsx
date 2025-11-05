import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { formatDate } from '@/lib/utils';
import { Calendar, Clock, User, Eye, Heart } from 'lucide-react';
import { ArticleActions } from '@/components/articles/ArticleActions';
import { CommentSection } from '@/components/comments/CommentSection';
import { RelatedArticles } from '@/components/articles/RelatedArticles';
import { ShareButtons } from '@/components/ShareButtons';
import type { Metadata } from 'next';

interface ArticlePageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const supabase = await createClient();
  const { data: article } = await supabase
    .from('articles')
    .select('title, excerpt, meta_title, meta_description, featured_image_url')
    .eq('slug', params.slug)
    .single();

  if (!article) {
    return {
      title: 'Article Not Found',
    };
  }

  return {
    title: article.meta_title || article.title,
    description: article.meta_description || article.excerpt || '',
    openGraph: {
      title: article.title,
      description: article.excerpt || '',
      images: article.featured_image_url ? [article.featured_image_url] : [],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const supabase = await createClient();

  // Fetch article
  const { data: article } = await supabase
    .from('articles')
    .select(`
      *,
      author:profiles!articles_author_id_fkey(*)
    `)
    .eq('slug', params.slug)
    .eq('status', 'published')
    .single();

  if (!article) {
    notFound();
  }

  // Track article view
  try {
    await supabase.rpc('increment_article_views', { article_id: article.id });
  } catch (error) {
    // Silently fail if view tracking fails
  }

  // Fetch view count and reaction count
  const { count: viewCount } = await supabase
    .from('article_views')
    .select('*', { count: 'exact', head: true })
    .eq('article_id', article.id);

  const { count: reactionCount } = await supabase
    .from('article_reactions')
    .select('*', { count: 'exact', head: true })
    .eq('article_id', article.id);

  const imageUrl = article.featured_image_url || '/images/placeholder.jpg';

  return (
    <article className="py-8">
      <div className="container max-w-4xl">
        {/* Header */}
        <header className="mb-8">
          {article.category && (
            <Link
              href={`/category/${article.category}`}
              className="inline-block px-3 py-1 bg-primary text-white text-sm font-semibold rounded-full mb-4 hover:bg-primary/90 transition-colors"
            >
              {article.category}
            </Link>
          )}
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{article.title}</h1>
          {article.excerpt && (
            <p className="text-xl text-muted-foreground">{article.excerpt}</p>
          )}
        </header>

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-4 pb-6 mb-6 border-b">
          {article.author && (
            <div className="flex items-center gap-2">
              {article.author.avatar_url && (
                <Image
                  src={article.author.avatar_url}
                  alt={article.author.full_name || 'Author'}
                  width={40}
                  height={40}
                  className="rounded-full"
                />
              )}
              <div>
                <p className="text-sm font-medium">{article.author.full_name || 'Anonymous'}</p>
                {article.author.role && (
                  <p className="text-xs text-muted-foreground">{article.author.role}</p>
                )}
              </div>
            </div>
          )}
          <div className="flex items-center gap-4 text-sm text-muted-foreground ml-auto">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {formatDate(article.published_at || article.created_at)}
            </span>
            {article.reading_time && (
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {article.reading_time} min
              </span>
            )}
            {viewCount !== null && (
              <span className="flex items-center gap-1">
                <Eye className="h-4 w-4" />
                {viewCount}
              </span>
            )}
            {reactionCount !== null && (
              <span className="flex items-center gap-1">
                <Heart className="h-4 w-4" />
                {reactionCount}
              </span>
            )}
          </div>
        </div>

        {/* Featured Image */}
        {article.featured_image_url && (
          <div className="mb-8 rounded-lg overflow-hidden">
            <Image
              src={article.featured_image_url}
              alt={article.title}
              width={1200}
              height={675}
              className="w-full h-auto"
              priority
            />
          </div>
        )}

        {/* Article Content */}
        <div className="prose prose-lg max-w-none mb-8" dangerouslySetInnerHTML={{ __html: article.content }} />

        {/* Tags */}
        {article.tags && article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {article.tags.map((tag: string) => (
              <Link
                key={tag}
                href={`/tag/${tag}`}
                className="px-3 py-1 bg-secondary hover:bg-secondary/80 rounded-full text-sm transition-colors"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}

        {/* Share & Actions */}
        <div className="flex items-center justify-between py-6 border-y mb-8">
          <ShareButtons article={article} />
          <ArticleActions articleId={article.id} />
        </div>

        {/* Author Bio */}
        {article.author && article.author.bio && (
          <div className="bg-muted/50 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-bold mb-2">About the Author</h3>
            <div className="flex gap-4">
              {article.author.avatar_url && (
                <Image
                  src={article.author.avatar_url}
                  alt={article.author.full_name || 'Author'}
                  width={80}
                  height={80}
                  className="rounded-full"
                />
              )}
              <div>
                <p className="font-medium mb-1">{article.author.full_name}</p>
                <p className="text-sm text-muted-foreground">{article.author.bio}</p>
              </div>
            </div>
          </div>
        )}

        {/* Related Articles */}
        <RelatedArticles category={article.category} currentArticleId={article.id} />

        {/* Comments */}
        <CommentSection articleId={article.id} />
      </div>
    </article>
  );
}
