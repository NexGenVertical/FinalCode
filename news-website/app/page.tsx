import { Suspense } from 'react';
import { FeaturedArticles } from '@/components/articles/FeaturedArticles';
import { LatestArticles } from '@/components/articles/LatestArticles';

function FeaturedSkeleton() {
  return (
    <div className="py-12">
      <div className="container">
        <div className="h-8 w-48 bg-muted animate-pulse rounded mb-6" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="lg:row-span-2">
            <div className="aspect-[16/9] bg-muted animate-pulse rounded-lg" />
          </div>
          <div className="grid grid-cols-1 gap-6">
            <div className="aspect-[16/9] bg-muted animate-pulse rounded-lg" />
            <div className="aspect-[16/9] bg-muted animate-pulse rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}

function LatestSkeleton() {
  return (
    <div className="py-12 bg-muted/30">
      <div className="container">
        <div className="h-8 w-48 bg-muted animate-pulse rounded mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-card rounded-lg overflow-hidden border">
              <div className="aspect-[16/9] bg-muted animate-pulse" />
              <div className="p-4 space-y-3">
                <div className="h-4 w-20 bg-muted animate-pulse rounded" />
                <div className="h-6 bg-muted animate-pulse rounded" />
                <div className="h-4 bg-muted animate-pulse rounded" />
                <div className="h-3 w-32 bg-muted animate-pulse rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Suspense fallback={<FeaturedSkeleton />}>
        <FeaturedArticles />
      </Suspense>

      <Suspense fallback={<LatestSkeleton />}>
        <LatestArticles limit={12} />
      </Suspense>
    </div>
  );
}
