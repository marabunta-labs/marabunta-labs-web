import JsonLd from './components/JsonLd';
import HomeClient from './HomeClient';
import { SITE_URL } from './projects/data';

const organization = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'Marabunta Labs',
  url: SITE_URL,
  description:
    'A personal lab building and shipping a tech product every 30 days: VS Code extensions, web apps, games and a Telegram bot.',
  email: 'rodolerio@gmail.com',
  sameAs: ['https://github.com/marabunta-labs', 'https://x.com/marabunta_labs'],
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    organization,
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Marabunta Labs',
      url: SITE_URL,
      inLanguage: ['en', 'es'],
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <HomeClient />
    </>
  );
}
