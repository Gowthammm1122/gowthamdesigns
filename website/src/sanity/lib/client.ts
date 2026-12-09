import { createClient } from 'next-sanity';
import { apiVersion, dataset, isSanityConfigured, projectId } from '../env';

export const client = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      // Use live Sanity API in development for instant feedback; edge CDN in production
      useCdn: process.env.NODE_ENV === 'production',
      perspective: 'published',
      token: process.env.SANITY_API_READ_TOKEN,
    })
  : null;
