import type { Metadata } from 'next';

// Defining openGraph/twitter in a page replaces the layout's objects (and drops the
// file-based image), so every page builds them here with the shared social card.
const OG_IMAGE = {
  url: '/opengraph-image.png',
  width: 1200,
  height: 630,
  alt: 'Marabunta Labs: 12 projects in 12 months, a new tech product every 30 days',
};

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} | Marabunta Labs`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      title: fullTitle,
      description,
      siteName: 'Marabunta Labs',
      locale: 'en_US',
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@marabunta_labs',
      creator: '@parodin',
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
