export interface Article {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string | null;
  featured_image_url: string | null;
  author_id: string;
  author_name: string | null;
  status: string;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  tags: string[] | null;
  reading_time: number | null;
  language: string;
  video_url: string | null;
  video_type: string | null;
  category: string;
  meta_title: string | null;
  meta_description: string | null;
  workflow_status: string;
  reviewed_by: string | null;
  reviewed_at: string | null;
  review_notes: string | null;
  translation_group_id: string | null;
  is_primary_language: boolean | null;
  base_article_id: string | null;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  color: string | null;
  icon: string | null;
  sort_order: number | null;
  is_active: boolean | null;
  parent_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  role: string | null;
  bio: string | null;
  avatar_url: string | null;
  website_url: string | null;
  twitter_handle: string | null;
  linkedin_url: string | null;
  location: string | null;
  email_verified: boolean | null;
  newsletter_subscribed: boolean | null;
  created_at: string;
  updated_at: string;
}

export interface Comment {
  id: string;
  article_id: string;
  user_id: string;
  content: string;
  parent_id: string | null;
  is_approved: boolean;
  created_at: string;
  updated_at: string;
  user?: Profile;
}

export interface ArticleReaction {
  id: string;
  article_id: string;
  user_id: string;
  reaction_type: string;
  created_at: string;
}

export interface Bookmark {
  id: string;
  user_id: string;
  article_id: string;
  created_at: string;
}

export interface BreakingNews {
  id: string;
  title: string;
  link: string;
  is_active: boolean;
  priority: number;
  created_at: string;
  expires_at: string | null;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  created_at: string;
  updated_at: string;
}

export interface Advertisement {
  id: string;
  title: string;
  image_url: string;
  link_url: string;
  placement: string;
  is_active: boolean;
  start_date: string | null;
  end_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface NewsletterSubscription {
  id: string;
  email: string;
  is_active: boolean;
  verified: boolean;
  created_at: string;
}

export interface SiteSettings {
  id: string;
  key: string;
  value: any;
  created_at: string;
  updated_at: string;
}

export interface ArticleWithAuthor extends Article {
  author?: Profile;
  reaction_count?: number;
  view_count?: number;
  comment_count?: number;
}
