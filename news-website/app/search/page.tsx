import { createClient } from '@/lib/supabase/server';
import { ArticleCard } from '@/components/articles/ArticleCard';
import { Search as SearchIcon } from 'lucide-react';
import type { ArticleWithAuthor } from '@/lib/types';

interface SearchPageProps {
  searchParams: {
    q?: string;
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q || '';
  const supabase = await createClient();

  let articles: ArticleWithAuthor[] = [];

  if (query) {
    const { data } = await supabase
      .from('articles')
      .select(`
        *,
        author:profiles!articles_author_id_fkey(full_name)
      `)
      .eq('status', 'published')
      .or(`title.ilike.%${query}%,excerpt.ilike.%${query}%,content.ilike.%${query}%`)
      .order('published_at', { ascending: false })
      .limit(24);

    articles = data ? data.map((article) => ({
      ...article,
      author_name: article.author?.full_name || null,
    })) : [];
  }

  return (
    <div className="py-12">
      <div className="container">
        {/* Search Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <SearchIcon className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold">Search Results</h1>
          </div>
          
          {query && (
            <p className="text-xl text-muted-foreground">
              {articles.length} result{articles.length !== 1 ? 's' : ''} for "{query}"
            </p>
          )}

          {/* Search Form */}
          <form action="/search" method="GET" className="mt-6 max-w-2xl">
            <div className="flex gap-2">
              <input
                type="search"
                name="q"
                defaultValue={query}
                placeholder="Search articles..."
                className="flex-1 px-4 py-3 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
              >
                Search
              </button>
            </div>
          </form>
        </div>

        {/* Results */}
        {query ? (
          articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No articles found matching your search.</p>
            </div>
          )
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Enter a search term to find articles.</p>
          </div>
        )}
      </div>
    </div>
  );
}
