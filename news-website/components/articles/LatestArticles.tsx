import { createClient } from '@/lib/supabase/server';
import { ArticleCard } from '@/components/articles/ArticleCard';
import type { ArticleWithAuthor } from '@/lib/types';

interface LatestArticlesProps {
  limit?: number;
  excludeIds?: string[];
}

export async function LatestArticles({ limit = 12, excludeIds = [] }: LatestArticlesProps) {
  const supabase = await createClient();

  let query = supabase
    .from('articles')
    .select(`
      *,
      author:profiles!articles_author_id_fkey(full_name, avatar_url)
    `)
    .eq('status', 'published')
    .not('published_at', 'is', null)
    .order('published_at', { ascending: false })
    .limit(limit);

  if (excludeIds.length > 0) {
    query = query.not('id', 'in', `(${excludeIds.join(',')})`);
  }

  const { data: articles } = await query;

  if (!articles || articles.length === 0) {
    return (
      <section className="py-12 bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold mb-6">Latest News</h2>
          <p className="text-muted-foreground">No articles available yet.</p>
        </div>
      </section>
    );
  }

  const articlesWithAuthor: ArticleWithAuthor[] = articles.map((article) => ({
    ...article,
    author_name: article.author?.full_name || null,
  }));

  return (
    <section className="py-12 bg-muted/30">
      <div className="container">
        <h2 className="text-3xl font-bold mb-6">Latest News</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {articlesWithAuthor.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}
