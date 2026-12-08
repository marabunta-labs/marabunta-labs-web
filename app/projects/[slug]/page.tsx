import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { pageMetadata } from '../../lib/metadata';
import JsonLd from '../../components/JsonLd';
import SiteFooter from '../../components/SiteFooter';
import ProjectMedia from '../../components/ProjectMedia';
import Breadcrumbs, { breadcrumbJsonLd, type Crumb } from '../../components/Breadcrumbs';
import { getProject, projectDescription, projects, SITE_URL } from '../data';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.name}: ${project.headline}`,
    description: projectDescription(project),
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const path = `/projects/${project.slug}`;
  const crumbs: Crumb[] = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: project.name, path },
  ];
  const organization = { '@type': 'Organization', name: 'Marabunta Labs', url: SITE_URL };
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': project.schema.type,
        '@id': `${SITE_URL}${path}#app`,
        name: project.name,
        url: project.live.url,
        mainEntityOfPage: `${SITE_URL}${path}`,
        description: projectDescription(project),
        applicationCategory: project.schema.category,
        operatingSystem: project.schema.operatingSystem,
        ...(project.schema.inLanguage && { inLanguage: project.schema.inLanguage }),
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
        ...(project.github && { codeRepository: project.github }),
        publisher: organization,
        author: organization,
      },
      breadcrumbJsonLd(crumbs),
    ],
  };

  const button =
    'inline-flex items-center gap-2 px-5 py-3 rounded-lg font-bold transition-all';

  return (
    <main className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-indigo-500 selection:text-white px-6 py-12">
      <JsonLd data={jsonLd} />
      <div className="max-w-3xl mx-auto">
        <Breadcrumbs crumbs={crumbs} />
        <h1 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight">
          {project.name}{' '}
          <span className="block text-xl md:text-2xl font-bold text-indigo-400 mt-2">{project.headline}</span>
        </h1>
        <p className="text-lg text-slate-400 leading-relaxed mb-8">{project.summary}</p>

        <div className="flex flex-wrap gap-3 mb-12">
          <a
            href={project.live.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${button} bg-indigo-600 hover:bg-indigo-500 text-white`}
          >
            {project.live.label} <ExternalLink size={16} aria-hidden="true" />
          </a>
          {project.extra?.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${button} border border-slate-700 hover:border-indigo-500 text-white`}
            >
              {link.label} <ExternalLink size={16} aria-hidden="true" />
            </a>
          ))}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`${button} border border-slate-700 hover:border-slate-500 text-slate-300`}
            >
              <FaGithub size={16} aria-hidden="true" /> Source on GitHub
            </a>
          )}
        </div>

        {project.media && <ProjectMedia media={project.media} name={project.name} />}

        <h2 className="text-xl font-bold text-white mb-3">About {project.name}</h2>
        <div className="space-y-4 leading-relaxed text-slate-400 mb-10">
          {project.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <h2 className="text-xl font-bold text-white mb-3">Highlights</h2>
        <ul className="list-disc pl-5 space-y-2 text-slate-400 mb-10">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <p className="text-slate-400">
          {project.name} is part of the{' '}
          <Link href="/" className="text-indigo-400 hover:text-indigo-300 underline">
            Marabunta Labs
          </Link>{' '}
          challenge.{' '}
          <Link href="/projects" className="text-indigo-400 hover:text-indigo-300 underline">
            See all projects
          </Link>
          .
        </p>
        <SiteFooter />
      </div>
    </main>
  );
}
