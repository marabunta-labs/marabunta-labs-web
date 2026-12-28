import type { Project, ProjectPlatform, ProjectTopic } from './data';

export const platformLabels: Record<ProjectPlatform, string> = {
  web: 'Web apps',
  mobile: 'Mobile apps',
  vscode: 'VS Code extensions',
  'browser-extension': 'Browser extensions',
  cli: 'Command-line tools',
  bot: 'Telegram bots',
};

export const topicLabels: Record<ProjectTopic, string> = {
  development: 'Development',
  cloud: 'Cloud',
  productivity: 'Productivity',
  utilities: 'Utilities',
  film: 'Film & video',
  creativity: 'Creativity',
  ai: 'AI',
  legal: 'Legal',
  security: 'Security',
  games: 'Games',
  food: 'Food',
  maps: 'Maps',
  community: 'Community',
  education: 'Education',
  languages: 'Languages',
  data: 'Data',
};

const normalize = (text: string) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function filterProjects(
  projects: Project[],
  query: string,
  platforms: ProjectPlatform[],
  topics: ProjectTopic[],
): Project[] {
  const search = normalize(query.trim());
  return projects.filter((project) =>
    (!platforms.length || project.platforms.some((platform) => platforms.includes(platform)))
    && (!topics.length || project.topics.some((topic) => topics.includes(topic)))
    && (!search || normalize([
      project.name, project.slug, project.headline, project.card.en, project.card.es,
      ...project.platforms.map((platform) => platformLabels[platform]),
      ...project.topics.map((topic) => topicLabels[topic]),
    ].join(' ')).includes(search)),
  );
}
