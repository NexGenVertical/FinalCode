# Vercel Deployment Guide for News Website

This guide will help you deploy the News Website to Vercel with optimal configuration.

## Pre-Deployment Checklist

### 1. Supabase Setup
Ensure your Supabase project has:
- All required tables created and configured
- Row Level Security (RLS) policies enabled
- Auth providers configured
- Storage buckets created (if using file uploads)

### 2. Environment Variables
You'll need these environment variables:
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key
- `SUPABASE_SERVICE_ROLE_KEY` - Your Supabase service role key (optional, for admin operations)

## Deployment Steps

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push to Git Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [Vercel Dashboard](https://vercel.com/new)
   - Click "Import Project"
   - Select your GitHub repository
   - Click "Import"

3. **Configure Environment Variables**
   - In the import screen, expand "Environment Variables"
   - Add all three environment variables
   - Click "Deploy"

4. **Wait for Deployment**
   - Vercel will automatically detect Next.js
   - Build process takes 2-5 minutes
   - You'll get a deployment URL when complete

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   cd news-website
   vercel
   ```

4. **Follow the prompts**
   - Set up and deploy: Yes
   - Which scope: Select your account
   - Link to existing project: No
   - Project name: news-website (or your choice)
   - Directory: ./ (current directory)

5. **Add Environment Variables**
   ```bash
   vercel env add NEXT_PUBLIC_SUPABASE_URL
   vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
   vercel env add SUPABASE_SERVICE_ROLE_KEY
   ```
   
   For each command, select "Production", "Preview", and "Development" when prompted.

6. **Redeploy with Environment Variables**
   ```bash
   vercel --prod
   ```

## Post-Deployment Configuration

### 1. Custom Domain (Optional)
1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add your custom domain
4. Configure DNS records as instructed

### 2. Supabase Configuration
Update your Supabase project settings:
1. Go to Authentication > URL Configuration
2. Add your Vercel deployment URL to "Site URL"
3. Add your domain to "Redirect URLs"

### 3. Performance Optimization

**Enable Vercel Analytics**
```bash
pnpm add @vercel/analytics
```

Update `app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

**Enable Speed Insights**
```bash
pnpm add @vercel/speed-insights
```

Update `app/layout.tsx`:
```typescript
import { SpeedInsights } from '@vercel/speed-insights/next';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
```

### 4. Environment-Specific Configuration

**Preview Deployments**
- Vercel creates preview deployments for every branch
- Use these for testing before production
- Preview deployments use production environment variables by default

**Development Environment**
For local development, use `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
SUPABASE_SERVICE_ROLE_KEY=your_service_key
```

## Troubleshooting

### Build Fails

**Issue**: Build fails with "Module not found"
**Solution**: Ensure all dependencies are in `package.json` and run `pnpm install` locally first

**Issue**: Build fails with TypeScript errors
**Solution**: Run `pnpm run build` locally to catch errors before deploying

**Issue**: Build fails due to Node version
**Solution**: Add `.nvmrc` file with content `20` to specify Node version

### Runtime Errors

**Issue**: 500 Internal Server Error
**Solution**: Check Vercel function logs in the dashboard

**Issue**: Supabase connection fails
**Solution**: Verify environment variables are set correctly in Vercel

**Issue**: Images not loading
**Solution**: Check `next.config.ts` has correct `remotePatterns` for your image domains

### Performance Issues

**Issue**: Slow page loads
**Solution**: 
- Enable ISR for dynamic pages
- Use `loading.tsx` files for better UX
- Implement proper caching strategies

**Issue**: Large bundle size
**Solution**:
- Use dynamic imports for heavy components
- Enable tree-shaking for unused code
- Analyze bundle with `@next/bundle-analyzer`

## Monitoring and Maintenance

### Vercel Dashboard
Monitor your deployment:
- **Analytics**: Track page views and user engagement
- **Logs**: View function execution logs
- **Performance**: Check Core Web Vitals
- **Deployments**: View deployment history

### Database Monitoring
Monitor Supabase:
- **Database**: Check query performance
- **Auth**: Monitor user sign-ups and logins
- **Storage**: Track storage usage
- **Logs**: Review API logs

### Regular Maintenance
1. **Update Dependencies**: Run `pnpm update` monthly
2. **Security Patches**: Apply security updates promptly
3. **Performance Audits**: Use Lighthouse monthly
4. **Database Cleanup**: Archive old data periodically

## Scaling Considerations

### Traffic Growth
- Vercel scales automatically
- Consider Edge Functions for global performance
- Implement proper caching strategies

### Database Performance
- Add indexes for frequently queried columns
- Use database connection pooling
- Consider read replicas for high traffic

### Cost Optimization
- Use ISR to reduce function invocations
- Optimize images to reduce bandwidth
- Monitor Vercel usage in dashboard
- Consider Vercel Pro for production apps

## Security Best Practices

1. **Environment Variables**: Never commit secrets to git
2. **API Routes**: Validate all inputs
3. **Authentication**: Use secure session handling
4. **HTTPS**: Vercel provides HTTPS automatically
5. **CSP Headers**: Configure Content Security Policy
6. **Rate Limiting**: Implement for API routes

## Backup Strategy

1. **Database**: Use Supabase automatic backups
2. **Code**: Maintain Git repository
3. **Media**: Back up Supabase storage buckets
4. **Environment**: Document all environment variables

## Support Resources

- **Vercel Documentation**: https://vercel.com/docs
- **Next.js Documentation**: https://nextjs.org/docs
- **Supabase Documentation**: https://supabase.com/docs
- **Vercel Support**: support@vercel.com
- **Community**: Vercel Discord, GitHub Discussions

## Continuous Deployment

Vercel automatically deploys when you push to:
- **Main branch**: Production deployment
- **Other branches**: Preview deployments
- **Pull requests**: Preview deployments with unique URLs

## Rollback Procedure

If a deployment has issues:
1. Go to Vercel dashboard
2. Select the project
3. Go to "Deployments"
4. Find the last working deployment
5. Click "..." menu and select "Promote to Production"

---

Your News Website is now ready for production on Vercel!
