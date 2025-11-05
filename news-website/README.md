# News Website - Next.js Application

A modern, production-ready news website built with Next.js 16, TypeScript, Tailwind CSS, and Supabase.

## Features

- Modern Next.js 16 with App Router
- Full Supabase integration (Auth, Database, Storage)
- Server-side rendering (SSR) and Incremental Static Regeneration (ISR)
- Responsive design with Tailwind CSS
- Dark mode support
- Article management system
- User authentication and profiles
- Comment system with moderation
- Bookmark functionality
- Newsletter subscriptions
- Breaking news alerts
- Cookie consent management
- SEO optimized
- Admin panel for content management

## Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **State Management**: TanStack Query
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React
- **Animations**: Framer Motion

## Prerequisites

- Node.js 18.x or higher (20.x recommended)
- pnpm (or npm/yarn)
- Supabase account

## Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

## Installation

1. Clone the repository
2. Install dependencies:

```bash
pnpm install
```

3. Set up your environment variables
4. Run the development server:

```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Database Setup

The application expects the following tables in your Supabase database:

- articles
- profiles
- categories
- comments
- bookmarks
- article_reactions
- article_views
- article_tags
- breaking_news
- newsletter_subscriptions
- tags
- advertisements
- cookie_consents
- site_settings
- social_shares
- search_history
- notifications
- user_preferences

## Deployment to Vercel

### Quick Deploy

1. Push your code to GitHub
2. Import the repository in Vercel
3. Configure environment variables in Vercel dashboard
4. Deploy

### Manual Deploy

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel
```

### Environment Variables in Vercel

Add these environment variables in your Vercel project settings:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

### Build Configuration

Vercel will automatically detect Next.js and use these settings:
- **Build Command**: `next build`
- **Output Directory**: `.next`
- **Install Command**: `pnpm install`

## Project Structure

```
news-website/
├── app/                    # Next.js app directory
│   ├── (auth)/            # Authentication pages
│   ├── admin/             # Admin panel
│   ├── article/           # Article pages
│   ├── category/          # Category pages
│   ├── dashboard/         # User dashboard
│   └── search/            # Search functionality
├── components/            # Reusable components
│   ├── articles/          # Article-related components
│   ├── comments/          # Comment components
│   ├── layout/            # Layout components
│   └── providers/         # Context providers
├── lib/                   # Utility functions
│   ├── supabase/          # Supabase client setup
│   ├── types.ts           # TypeScript types
│   └── utils.ts           # Helper functions
├── public/                # Static assets
└── middleware.ts          # Next.js middleware
```

## Key Features Implementation

### Authentication
- Email/password authentication via Supabase Auth
- Protected routes with middleware
- User profiles and roles

### Article System
- Create, read, update articles
- Rich text content support
- Featured images and media
- Categories and tags
- Reading time calculation
- View tracking
- Reaction system

### User Features
- Personal dashboard
- Bookmark articles
- Comment on articles
- Newsletter subscription
- Profile management

### Admin Panel
- Content management
- User management
- Comment moderation
- Analytics overview
- Site settings

### SEO & Performance
- Dynamic meta tags
- Open Graph support
- Image optimization
- ISR for dynamic content
- Edge runtime optimization

## Performance Optimizations

- Server-side rendering for critical pages
- Incremental Static Regeneration for articles
- Image optimization with Next.js Image
- Code splitting and lazy loading
- Caching strategies for Supabase queries

## Security Features

- Row Level Security (RLS) in Supabase
- CSRF protection
- XSS prevention
- Secure authentication flow
- Cookie consent management

## Monitoring and Analytics

The application is ready for:
- Vercel Analytics
- Google Analytics
- Error tracking (Sentry)
- Performance monitoring

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.

---

Built with Next.js and Supabase
