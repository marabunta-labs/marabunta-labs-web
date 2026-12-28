import type { Metadata } from 'next';
import { pageMetadata } from '../lib/metadata';
import JsonLd from '../components/JsonLd';
import SiteFooter from '../components/SiteFooter';
import Breadcrumbs, { breadcrumbJsonLd, type Crumb } from '../components/Breadcrumbs';
import { projectsNewestFirst, SITE_URL } from './data';
import ProjectCatalogue from './ProjectCatalogue';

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
        <ProjectCatalogue />
      </div>
      </div>
      <SiteFooter />
    </main>
  );
}
