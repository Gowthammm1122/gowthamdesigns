import SanityStudioClient from '@/components/SanityStudioClient';
import { isSanityConfigured } from '@/sanity/env';

export { metadata, viewport } from 'next-sanity/studio';

export function generateStaticParams() {
  return [{ tool: [] }];
}

export default function StudioPage() {
  return <SanityStudioClient configured={isSanityConfigured} />;
}
