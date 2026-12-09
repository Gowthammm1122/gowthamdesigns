import { Suspense, type ReactNode } from 'react';
import SmoothScroll from '@/components/SmoothScroll';
import SiteShell from '@/components/SiteShell';

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Suspense fallback={null}>
        <SmoothScroll />
      </Suspense>
      <SiteShell>{children}</SiteShell>
    </>
  );
}
