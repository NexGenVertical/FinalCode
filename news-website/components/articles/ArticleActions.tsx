'use client';

import { useState, useEffect } from 'react';
import { Heart, Bookmark } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

interface ArticleActionsProps {
  articleId: string;
}

export function ArticleActions({ articleId }: ArticleActionsProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const supabase = createClient();

  useEffect(() => {
    checkUserActions();
    fetchLikeCount();
  }, [articleId]);

  const checkUserActions = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data: reaction } = await supabase
      .from('article_reactions')
      .select('*')
      .eq('article_id', articleId)
      .eq('user_id', user.id)
      .single();

    const { data: bookmark } = await supabase
      .from('bookmarks')
      .select('*')
      .eq('article_id', articleId)
      .eq('user_id', user.id)
      .single();

    setIsLiked(!!reaction);
    setIsBookmarked(!!bookmark);
  };

  const fetchLikeCount = async () => {
    const { count } = await supabase
      .from('article_reactions')
      .select('*', { count: 'exact', head: true })
      .eq('article_id', articleId);

    setLikeCount(count || 0);
  };

  const toggleLike = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      window.location.href = '/auth/login';
      return;
    }

    if (isLiked) {
      await supabase
        .from('article_reactions')
        .delete()
        .eq('article_id', articleId)
        .eq('user_id', user.id);
      setIsLiked(false);
      setLikeCount(prev => prev - 1);
    } else {
      await supabase
        .from('article_reactions')
        .insert([{
          article_id: articleId,
          user_id: user.id,
          reaction_type: 'like'
        }]);
      setIsLiked(true);
      setLikeCount(prev => prev + 1);
    }
  };

  const toggleBookmark = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      window.location.href = '/auth/login';
      return;
    }

    if (isBookmarked) {
      await supabase
        .from('bookmarks')
        .delete()
        .eq('article_id', articleId)
        .eq('user_id', user.id);
      setIsBookmarked(false);
    } else {
      await supabase
        .from('bookmarks')
        .insert([{
          article_id: articleId,
          user_id: user.id
        }]);
      setIsBookmarked(true);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={toggleLike}
        className={`flex items-center gap-1 px-4 py-2 rounded-full border transition-colors ${
          isLiked ? 'bg-primary text-white border-primary' : 'hover:bg-secondary'
        }`}
      >
        <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
        <span className="text-sm font-medium">{likeCount}</span>
      </button>

      <button
        onClick={toggleBookmark}
        className={`p-2 rounded-full border transition-colors ${
          isBookmarked ? 'bg-primary text-white border-primary' : 'hover:bg-secondary'
        }`}
        aria-label="Bookmark"
      >
        <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
      </button>
    </div>
  );
}
