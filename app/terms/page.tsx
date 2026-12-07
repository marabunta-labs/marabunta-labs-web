import type { Metadata } from 'next';
import { pageMetadata } from '../lib/metadata';
import TermsContent from './TermsContent';

const description =
  'Terms of service for Marabunta Labs: code and projects are provided as is, Ko-fi contributions are voluntary donations, and the brand remains with the author.';

export const metadata: Metadata = pageMetadata({
  title: 'Terms of Service',
  description,
  path: '/terms',
});

export default function TermsPage() {
  return <TermsContent />;
}
