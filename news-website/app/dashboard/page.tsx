import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { User, Bookmark, Settings, LogOut } from 'lucide-react';
import { ArticleCard } from '@/components/articles/ArticleCard';
import type { ArticleWithAuthor } from '@/lib/types';

export default async function DashboardPage() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    redirect('/auth/login');
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  const { data: bookmarkedArticles } = await supabase
    .from('bookmarks')
    .select(`
      article:articles(
        *,
        author:profiles!articles_author_id_fkey(full_name)
      )
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(12);

  const bookmarks: ArticleWithAuthor[] = bookmarkedArticles
    ? bookmarkedArticles
        .filter((b: any) => b.article)
        .map((b: any) => ({
          ...b.article,
          author_name: b.article.author?.full_name || null,
        }))
    : [];

  return (
    <div className="py-12">
      <div className="container">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {profile?.full_name || user.email}!</p>
          </div>
          <Link
            href="/api/auth/logout"
            className="flex items-center gap-2 px-4 py-2 border rounded-md hover:bg-secondary transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </Link>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Link
            href="/dashboard/profile"
            className="flex items-center gap-4 p-6 bg-card border rounded-lg hover:shadow-lg transition-shadow"
          >
            <div className="p-3 bg-primary/10 rounded-full">
              <User className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold">Profile</h3>
              <p className="text-sm text-muted-foreground">Manage your profile</p>
            </div>
          </Link>

          <Link
            href="/dashboard/bookmarks"
            className="flex items-center gap-4 p-6 bg-card border rounded-lg hover:shadow-lg transition-shadow"
          >
            <div className="p-3 bg-primary/10 rounded-full">
              <Bookmark className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold">Bookmarks</h3>
              <p className="text-sm text-muted-foreground">{bookmarks.length} saved articles</p>
            </div>
          </Link>

          <Link
            href="/dashboard/settings"
            className="flex items-center gap-4 p-6 bg-card border rounded-lg hover:shadow-lg transition-shadow"
          >
            <div className="p-3 bg-primary/10 rounded-full">
              <Settings className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold">Settings</h3>
              <p className="text-sm text-muted-foreground">Account settings</p>
            </div>
          </Link>
        </div>

        {/* Bookmarked Articles */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Your Bookmarks</h2>
          {bookmarks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {bookmarks.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-muted/30 rounded-lg">
              <Bookmark className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">You haven't bookmarked any articles yet.</p>
              <Link href="/" className="inline-block mt-4 px-6 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors">
                Browse Articles
              </Link>
            </div>
          )}
        </section>

        {/* Admin Panel Link (for admins only) */}
        {profile?.role === 'admin' && (
          <div className="mt-12 p-6 bg-primary/10 border-2 border-primary rounded-lg">
            <h3 className="text-lg font-bold mb-2">Admin Access</h3>
            <p className="text-sm text-muted-foreground mb-4">
              You have admin privileges. Access the admin panel to manage content.
            </p>
            <Link
              href="/admin"
              className="inline-block px-6 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
            >
              Go to Admin Panel
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
