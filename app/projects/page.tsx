import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { pageMetadata } from '../lib/metadata';
import JsonLd from '../components/JsonLd';
import SiteFooter from '../components/SiteFooter';
import Breadcrumbs, { breadcrumbJsonLd, type Crumb } from '../components/Breadcrumbs';
import { projectsNewestFirst, SITE_URL } from './data';

const description =
  'Explore Marabunta Labs projects: VS Code extensions, a Python CLI, web apps, games and a Telegram bot.';

export const metadata: Metadata = pageMetadata({
  title: 'Projects: Extensions, Apps and Games',
  description,
  path: '/projects',
});

const crumbs: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
];

const kindLabel = {
  web: 'Web app',
  extension: 'VS Code extension',
  cli: 'Command-line tool',
  bot: 'Telegram bot',
} as const;

const projectGroups = [
  { title: 'New projects', items: projectsNewestFirst.filter((project) => project.month === undefined) },
  { title: 'The 2026 challenge', items: projectsNewestFirst.filter((project) => project.month !== undefined) },
];
const groupedProjects = projectGroups.flatMap((group) => group.items);

export default function ProjectsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/projects#page`,
        url: `${SITE_URL}/projects`,
        name: 'Marabunta Labs projects',
        description,
        isPartOf: { '@type': 'WebSite', url: SITE_URL, name: 'Marabunta Labs' },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: groupedProjects.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `${SITE_URL}/projects/${p.slug}`,
            name: p.name,
          })),
        },
      },
      breadcrumbJsonLd(crumbs),
    ],
  };

  return (
    <main className="min-h-screen flex flex-col bg-slate-950 text-slate-300 font-sans selection:bg-indigo-500 selection:text-white">
      <JsonLd data={jsonLd} />
      <div className="flex-1 px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <Breadcrumbs crumbs={crumbs} />
        <h1 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight">
          Marabunta Labs projects
        </h1>
        <p className="text-lg text-slate-400 leading-relaxed max-w-3xl mb-12">
          Marabunta Labs is a personal experimentation lab. Explore {projectsNewestFirst.length} tools, apps,
          games and more, including the 12 projects from the completed 2026 challenge.
        </p>
        {projectGroups.map((group) => (
        <section key={group.title} className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">{group.title}</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {group.items.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/projects/${p.slug}`}
                className="h-full border border-slate-800 bg-slate-900/40 rounded-xl p-6 flex flex-col justify-between hover:border-indigo-500 hover:-translate-y-1 transition-all"
              >
                <span>
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">
                    {kindLabel[p.kind]}
                  </span>
                  <span className="block text-xl font-bold text-white mt-2 mb-2">{p.name}</span>
                  <span className="block text-sm text-slate-400">{p.card.en}</span>
                </span>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-indigo-400">
                  Details <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
          </ul>
        </section>
        ))}
      </div>
      </div>
      <SiteFooter />
    </main>
  );
}
