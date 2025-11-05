import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { BreakingNewsBar } from '@/components/layout/BreakingNewsBar';
import { CookieConsent } from '@/components/CookieConsent';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'News Website - Latest News & Articles',
    template: '%s | News Website',
  },
  description: 'Stay updated with the latest news, articles, and breaking stories from around the world.',
  keywords: ['news', 'articles', 'breaking news', 'world news', 'latest updates'],
  authors: [{ name: 'News Website' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://news-website.vercel.app',
    title: 'News Website - Latest News & Articles',
    description: 'Stay updated with the latest news and articles',
    siteName: 'News Website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'News Website',
    description: 'Latest news and articles',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <BreakingNewsBar />
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <CookieConsent />
        </Providers>
      </body>
    </html>
  );
}
