# Quick Start Guide - News Website

## Prerequisites
- Node.js 20+ (recommended) or 18+ (with warnings)
- pnpm, npm, or yarn
- Supabase account with the database already set up
- Git (for version control)

## Setup Instructions

### 1. Clone or Navigate to Project
```bash
cd /workspace/news-website
```

### 2. Install Dependencies
```bash
pnpm install
```

### 3. Configure Environment Variables
The `.env.local` file is already configured with your Supabase credentials:
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY

**IMPORTANT**: Never commit `.env.local` to version control.

### 4. Verify Database Setup
Ensure your Supabase database has:
- All required tables (articles, profiles, categories, etc.)
- RLS policies enabled
- The `increment_article_views` function created

### 5. Run Development Server
```bash
pnpm dev
```

Visit http://localhost:3000 to see your website.

### 6. Build for Production
```bash
pnpm build
```

### 7. Start Production Server (Local)
```bash
pnpm start
```

## Deployment to Vercel (Recommended)

### Quick Deploy
1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: News website"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy on Vercel**:
   - Go to https://vercel.com/new
   - Import your GitHub repository
   - Configure environment variables:
     - NEXT_PUBLIC_SUPABASE_URL
     - NEXT_PUBLIC_SUPABASE_ANON_KEY
     - SUPABASE_SERVICE_ROLE_KEY
   - Click "Deploy"

3. **Post-Deployment**:
   - Update Supabase Auth settings with your Vercel URL
   - Configure custom domain (optional)
   - Enable Vercel Analytics (optional)

### Using Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

## Common Commands

```bash
# Development
pnpm dev                # Start dev server
pnpm build              # Build for production
pnpm start              # Start production server
pnpm lint               # Run linter

# Dependencies
pnpm install            # Install dependencies
pnpm update             # Update dependencies
```

## Accessing Features

### As a Regular User
1. Visit the homepage
2. Click "Sign Up" to create an account
3. Verify your email
4. Log in and explore:
   - Read articles
   - Bookmark articles
   - Comment on articles
   - View your dashboard

### As an Admin
1. Manually set your user role to 'admin' in the Supabase database:
   ```sql
   UPDATE profiles 
   SET role = 'admin' 
   WHERE email = 'your_email@example.com';
   ```
2. Log in to your account
3. Navigate to Dashboard
4. Click "Go to Admin Panel"
5. Access admin features:
   - View statistics
   - Manage content
   - Moderate comments
   - Manage users

## Adding Content

### Creating Articles
1. Log in as an admin
2. Go to Admin Panel
3. Navigate to Articles section
4. Create new article with:
   - Title
   - Content (HTML supported)
   - Category
   - Featured image URL
   - Tags
   - Status (draft/published)

### Managing Categories
1. Admin Panel > Categories
2. Create categories with:
   - Name
   - Slug
   - Description
   - Color/Icon (optional)

## Troubleshooting

### Build Errors
**Issue**: Module not found
```bash
# Clear cache and reinstall
rm -rf node_modules .next
pnpm install
```

**Issue**: TypeScript errors
```bash
# Check for type errors
pnpm build
```

### Runtime Errors
**Issue**: Supabase connection failed
- Verify environment variables are set correctly
- Check Supabase project status
- Ensure RLS policies allow access

**Issue**: Images not loading
- Check image URLs are valid
- Verify `next.config.mjs` has correct `remotePatterns`
- Ensure images are accessible

### Development Issues
**Issue**: Hot reload not working
```bash
# Restart dev server
pnpm dev
```

**Issue**: Styles not applying
```bash
# Rebuild Tailwind
rm -rf .next
pnpm dev
```

## File Locations

- **Environment**: `.env.local`
- **Config**: `next.config.mjs`, `tailwind.config.ts`
- **Pages**: `app/` directory
- **Components**: `components/` directory
- **Types**: `lib/types.ts`
- **Utils**: `lib/utils.ts`
- **Supabase**: `lib/supabase/`

## Getting Help

1. Check `README.md` for general documentation
2. Check `DEPLOYMENT.md` for deployment details
3. Check `PROJECT_SUMMARY.md` for project overview
4. Review Next.js documentation: https://nextjs.org/docs
5. Review Supabase documentation: https://supabase.com/docs

## Next Steps

1. **Add Content**: Create categories and articles
2. **Customize Design**: Modify colors in `tailwind.config.ts`
3. **Configure**: Update site name in components
4. **Deploy**: Push to Vercel for production
5. **Monitor**: Set up analytics and error tracking
6. **Scale**: Optimize based on traffic patterns

---

Your news website is ready to go!
