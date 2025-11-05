import { createClient } from '@/lib/supabase/server';
import { ArticleCard } from '@/components/articles/ArticleCard';
import { TrendingUp } from 'lucide-react';
import type { ArticleWithAuthor } from '@/lib/types';

export async function FeaturedArticles() {
  const supabase = await createClient();

  const { data: articles } = await supabase
    .from('articles')
    .select(`
      *,
      author:profiles!articles_author_id_fkey(full_name, avatar_url)
    `)
    .eq('status', 'published')
    .not('published_at', 'is', null)
    .order('published_at', { ascending: false })
    .limit(3);

  if (!articles || articles.length === 0) return null;

  const articlesWithAuthor: ArticleWithAuthor[] = articles.map((article) => ({
    ...article,
    author_name: article.author?.full_name || null,
  }));

  return (
    <section className="py-12">
      <div className="container">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="h-6 w-6 text-primary" />
          <h2 className="text-3xl font-bold">Featured Stories</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Main Featured Article */}
          <div className="lg:row-span-2">
            {articlesWithAuthor[0] && (
              <ArticleCard article={articlesWithAuthor[0]} featured />
            )}
          </div>

          {/* Secondary Featured Articles */}
          <div className="grid grid-cols-1 gap-6">
            {articlesWithAuthor.slice(1, 3).map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
