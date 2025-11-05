import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { ArticleCard } from '@/components/articles/ArticleCard';
import type { ArticleWithAuthor, Category } from '@/lib/types';
import type { Metadata } from 'next';

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const supabase = await createClient();
  const { data: category } = await supabase
    .from('categories')
    .select('name, description')
    .eq('slug', params.slug)
    .single();

  if (!category) {
    return {
      title: 'Category Not Found',
    };
  }

  return {
    title: `${category.name} - News & Articles`,
    description: category.description || `Latest ${category.name} news and articles`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const supabase = await createClient();

  const { data: category } = await supabase
    .from('categories')
    .select('*')
    .eq('slug', params.slug)
    .single();

  if (!category) {
    notFound();
  }

  const { data: articles } = await supabase
    .from('articles')
    .select(`
      *,
      author:profiles!articles_author_id_fkey(full_name)
    `)
    .eq('status', 'published')
    .eq('category', params.slug)
    .order('published_at', { ascending: false })
    .limit(24);

  const articlesWithAuthor: ArticleWithAuthor[] = articles ? articles.map((article) => ({
    ...article,
    author_name: article.author?.full_name || null,
  })) : [];

  return (
    <div className="py-12">
      <div className="container">
        {/* Category Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{category.name}</h1>
          {category.description && (
            <p className="text-xl text-muted-foreground max-w-3xl">{category.description}</p>
          )}
        </div>

        {/* Articles Grid */}
        {articlesWithAuthor.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {articlesWithAuthor.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No articles found in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
