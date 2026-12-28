'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { projectsNewestFirst, type ProjectPlatform, type ProjectTopic } from './data';
import { filterProjects, platformLabels, topicLabels } from './filters';

const kindLabel = {
  web: 'Web app',
  extension: 'VS Code extension',
  cli: 'Command-line tool',
  bot: 'Telegram bot',
} as const;

const platforms = Object.keys(platformLabels) as ProjectPlatform[];
const topics = Object.keys(topicLabels) as ProjectTopic[];

export default function ProjectCatalogue() {
  const [query, setQuery] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<ProjectPlatform[]>([]);
  const [selectedTopics, setSelectedTopics] = useState<ProjectTopic[]>([]);
  const filtered = filterProjects(projectsNewestFirst, query, selectedPlatforms, selectedTopics);
  const groups = [
    { title: 'New projects', items: filtered.filter((project) => project.month === undefined) },
    { title: 'The 2026 challenge', items: filtered.filter((project) => project.month !== undefined) },
  ];
  const hasFilters = !!query || selectedPlatforms.length > 0 || selectedTopics.length > 0;
  const clearFilters = () => {
    setQuery('');
    setSelectedPlatforms([]);
    setSelectedTopics([]);
  };
  const filterClass = (selected: boolean) =>
    `flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 ${
      selected ? 'bg-indigo-500/20 text-indigo-200' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`;

  return (
    <>
      <label className="relative block mb-8">
        <span className="sr-only">Search projects</span>
        <Search aria-hidden="true" size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search projects..."
          className="w-full rounded-xl border border-slate-700 bg-slate-900 py-3 pl-11 pr-4 text-white placeholder:text-slate-500 focus:outline-2 focus:outline-offset-2 focus:outline-indigo-400"
        />
      </label>

      <div className="flex flex-col gap-8 md:flex-row md:items-start">
        <aside aria-label="Project filters" className="max-h-64 w-full shrink-0 overflow-y-auto rounded-xl border border-slate-800 bg-slate-900/40 p-4 md:max-h-none md:w-56">
          <fieldset>
            <legend className="px-3 text-xs font-bold uppercase tracking-wider text-slate-400">Platform</legend>
            <div className="mt-2">
              <button type="button" className={filterClass(selectedPlatforms.length === 0)} aria-pressed={selectedPlatforms.length === 0} onClick={() => setSelectedPlatforms([])}>
                All <span>{projectsNewestFirst.length}</span>
              </button>
              {platforms.map((platform) => (
                <button key={platform} type="button" className={filterClass(selectedPlatforms.includes(platform))} aria-pressed={selectedPlatforms.includes(platform)} onClick={() => setSelectedPlatforms((current) => current.includes(platform) ? current.filter((value) => value !== platform) : [...current, platform])}>
                  {platformLabels[platform]} <span>{projectsNewestFirst.filter((project) => project.platforms.includes(platform)).length}</span>
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-6">
            <legend className="px-3 text-xs font-bold uppercase tracking-wider text-slate-400">Topics</legend>
            <div className="mt-2">
              {topics.map((topic) => (
                <button key={topic} type="button" className={filterClass(selectedTopics.includes(topic))} aria-pressed={selectedTopics.includes(topic)} onClick={() => setSelectedTopics((current) => current.includes(topic) ? current.filter((value) => value !== topic) : [...current, topic])}>
                  {topicLabels[topic]} <span>{projectsNewestFirst.filter((project) => project.topics.includes(topic)).length}</span>
                </button>
              ))}
            </div>
          </fieldset>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <p aria-live="polite" className="text-sm text-slate-400">
              Showing {filtered.length} of {projectsNewestFirst.length} projects
            </p>
            {hasFilters && (
              <button type="button" onClick={clearFilters} className="text-sm font-medium text-indigo-400 hover:text-indigo-300">
                Clear filters
              </button>
            )}
          </div>
          {filtered.length === 0 && (
            <p className="rounded-xl border border-slate-800 bg-slate-900/40 p-6 text-slate-400">
              No projects match your search and filters.
            </p>
          )}
          {groups.filter((group) => group.items.length > 0).map((group) => (
            <section key={group.title} className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-6">{group.title}</h2>
              <ul className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {group.items.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="h-full border border-slate-800 bg-slate-900/40 rounded-xl p-6 flex flex-col justify-between hover:border-indigo-500 hover:-translate-y-1 transition-all"
                    >
                      <span>
                        <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">
                          {kindLabel[project.kind]}
                        </span>
                        <span className="block text-xl font-bold text-white mt-2 mb-2">{project.name}</span>
                        <span className="block text-sm text-slate-400">{project.card.en}</span>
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
    </>
  );
}
