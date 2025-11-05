'use client';

import { Facebook, Twitter, Linkedin, Link as LinkIcon } from 'lucide-react';
import type { Article } from '@/lib/types';

interface ShareButtonsProps {
  article: Article;
}

export function ShareButtons({ article }: ShareButtonsProps) {
  const url = typeof window !== 'undefined' ? window.location.href : '';
  const title = article.title;

  const shareOnFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
  };

  const shareOnTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, '_blank');
  };

  const shareOnLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      alert('Link copied to clipboard!');
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium mr-2">Share:</span>
      <button
        onClick={shareOnFacebook}
        className="p-2 hover:bg-secondary rounded-full transition-colors"
        aria-label="Share on Facebook"
      >
        <Facebook className="h-5 w-5" />
      </button>
      <button
        onClick={shareOnTwitter}
        className="p-2 hover:bg-secondary rounded-full transition-colors"
        aria-label="Share on Twitter"
      >
        <Twitter className="h-5 w-5" />
      </button>
      <button
        onClick={shareOnLinkedIn}
        className="p-2 hover:bg-secondary rounded-full transition-colors"
        aria-label="Share on LinkedIn"
      >
        <Linkedin className="h-5 w-5" />
      </button>
      <button
        onClick={copyLink}
        className="p-2 hover:bg-secondary rounded-full transition-colors"
        aria-label="Copy link"
      >
        <LinkIcon className="h-5 w-5" />
      </button>
    </div>
  );
}
