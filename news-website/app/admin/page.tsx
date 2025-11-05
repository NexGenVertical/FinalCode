import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { FileText, Users, MessageCircle, Tag, TrendingUp, Settings } from 'lucide-react';

export default async function AdminPage() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    redirect('/auth/login');
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (profile?.role !== 'admin') {
    redirect('/dashboard');
  }

  // Fetch stats
  const { count: articlesCount } = await supabase
    .from('articles')
    .select('*', { count: 'exact', head: true });

  const { count: usersCount } = await supabase
    .from('profiles')
    .select('*', { count: 'exact', head: true });

  const { count: commentsCount } = await supabase
    .from('comments')
    .select('*', { count: 'exact', head: true });

  const { count: pendingCommentsCount } = await supabase
    .from('comments')
    .select('*', { count: 'exact', head: true })
    .eq('is_approved', false);

  return (
    <div className="py-12">
      <div className="container">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Admin Panel</h1>
            <p className="text-muted-foreground">Manage your news website</p>
          </div>
          <Link
            href="/dashboard"
            className="px-4 py-2 border rounded-md hover:bg-secondary transition-colors"
          >
            Back to Dashboard
          </Link>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-card border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-primary/10 rounded-full">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold">{articlesCount || 0}</h3>
            <p className="text-sm text-muted-foreground">Total Articles</p>
          </div>

          <div className="bg-card border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-primary/10 rounded-full">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold">{usersCount || 0}</h3>
            <p className="text-sm text-muted-foreground">Total Users</p>
          </div>

          <div className="bg-card border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-primary/10 rounded-full">
                <MessageCircle className="h-6 w-6 text-primary" />
              </div>
              {pendingCommentsCount && pendingCommentsCount > 0 && (
                <span className="px-2 py-1 bg-destructive text-white text-xs rounded-full">
                  {pendingCommentsCount}
                </span>
              )}
            </div>
            <h3 className="text-2xl font-bold">{commentsCount || 0}</h3>
            <p className="text-sm text-muted-foreground">Total Comments</p>
          </div>

          <div className="bg-card border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-primary/10 rounded-full">
                <Tag className="h-6 w-6 text-primary" />
              </div>
            </div>
            <h3 className="text-2xl font-bold">Coming Soon</h3>
            <p className="text-sm text-muted-foreground">Analytics</p>
          </div>
        </div>

        {/* Management Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link
            href="/admin/articles"
            className="bg-card border rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <FileText className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Articles</h3>
            <p className="text-sm text-muted-foreground">Create, edit, and manage articles</p>
          </Link>

          <Link
            href="/admin/comments"
            className="bg-card border rounded-lg p-6 hover:shadow-lg transition-shadow relative"
          >
            {pendingCommentsCount && pendingCommentsCount > 0 && (
              <span className="absolute top-4 right-4 px-2 py-1 bg-destructive text-white text-xs rounded-full">
                {pendingCommentsCount} pending
              </span>
            )}
            <MessageCircle className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Comments</h3>
            <p className="text-sm text-muted-foreground">Moderate user comments</p>
          </Link>

          <Link
            href="/admin/users"
            className="bg-card border rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <Users className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Users</h3>
            <p className="text-sm text-muted-foreground">Manage user accounts and roles</p>
          </Link>

          <Link
            href="/admin/categories"
            className="bg-card border rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <Tag className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Categories</h3>
            <p className="text-sm text-muted-foreground">Organize article categories</p>
          </Link>

          <Link
            href="/admin/newsletter"
            className="bg-card border rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <Settings className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Newsletter</h3>
            <p className="text-sm text-muted-foreground">Manage newsletter subscriptions</p>
          </Link>

          <Link
            href="/admin/settings"
            className="bg-card border rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <Settings className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Site Settings</h3>
            <p className="text-sm text-muted-foreground">Configure site settings</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
