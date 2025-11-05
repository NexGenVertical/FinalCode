'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import type { BreakingNews } from '@/lib/types';

export function BreakingNewsBar() {
  const [news, setNews] = useState<BreakingNews | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const fetchBreakingNews = async () => {
      const { data } = await supabase
        .from('breaking_news')
        .select('*')
        .eq('is_active', true)
        .gt('expires_at', new Date().toISOString())
        .order('priority', { ascending: false })
        .limit(1)
        .single();

      if (data) {
        setNews(data);
      }
    };

    fetchBreakingNews();
  }, []);

  if (!news || !isVisible) return null;

  return (
    <div className="bg-destructive text-white">
      <div className="container mx-auto">
        <div className="flex items-center justify-between py-2">
          <div className="flex items-center gap-2 flex-1">
            <span className="text-sm font-bold px-2 py-1 bg-white text-destructive rounded">
              BREAKING
            </span>
            <Link
              href={news.link}
              className="text-sm font-medium hover:underline truncate"
            >
              {news.title}
            </Link>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="p-1 hover:bg-white/20 rounded"
            aria-label="Close breaking news"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
