import type { Metadata } from 'next';
import ContactPage from '@/components/contact-page';

export const metadata: Metadata = {
  title: 'Contact — Gowtham',
  description:
    'Start a web design, motion system, or Next.js engineering project. Build a custom project brief or get in touch directly.',
};

export default function ContactRoute() {
  return <ContactPage />;
}
