import type { Metadata } from 'next';
import { pageMetadata } from '../lib/metadata';
import PrivacyContent from './PrivacyContent';

const description =
  'Privacy and cookie policy of Marabunta Labs: newsletter emails handled by Kit, cookie-free Vercel Web Analytics, and Google Analytics 4 only with your consent.';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy and Cookie Policy',
  description,
  path: '/privacy',
});

export default function PrivacyPage() {
  return <PrivacyContent />;
}
