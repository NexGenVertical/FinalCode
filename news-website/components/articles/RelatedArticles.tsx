import { createClient } from '@/lib/supabase/server';
import { ArticleCard } from '@/components/articles/ArticleCard';
import type { ArticleWithAuthor } from '@/lib/types';

interface RelatedArticlesProps {
  category: string;
  currentArticleId: string;
}

export async function RelatedArticles({ category, currentArticleId }: RelatedArticlesProps) {
  const supabase = await createClient();

  const { data: articles } = await supabase
    .from('articles')
    .select(`
      *,
      author:profiles!articles_author_id_fkey(full_name)
    `)
    .eq('status', 'published')
    .eq('category', category)
    .neq('id', currentArticleId)
    .limit(4);

  if (!articles || articles.length === 0) return null;

  const articlesWithAuthor: ArticleWithAuthor[] = articles.map((article) => ({
    ...article,
    author_name: article.author?.full_name || null,
  }));

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-6">Related Articles</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {articlesWithAuthor.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
}
