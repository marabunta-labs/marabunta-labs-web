import { test } from 'node:test';
import assert from 'node:assert/strict';
import { projectsNewestFirst } from '../app/projects/data.ts';
import { filterProjects, platformLabels, topicLabels } from '../app/projects/filters.ts';

const filter = (query = '', platforms = [], topics = []) =>
  filterProjects(projectsNewestFirst, query, platforms, topics);

test('empty filters preserve all projects and their order', () => {
  assert.deepEqual(filter(), projectsNewestFirst);
  assert.equal(new Set(projectsNewestFirst.map((project) => project.slug)).size, projectsNewestFirst.length);
});

test('search ignores case and accents and searches descriptions', () => {
  assert.deepEqual(filter('  POKE  ').map((project) => project.slug), ['poke-arena', 'poke-runner']);
  assert.ok(filter('bases de datos').some((project) => project.slug === 'sql-dbmap'));
  assert.deepEqual(filter('no-such-project'), []);
});

test('platforms and topics use OR within each group and AND across groups', () => {
  const found = filter('', ['vscode', 'bot'], ['development', 'productivity']);
  assert.deepEqual(found.map((project) => project.slug), ['json-lens', 'sql-dbmap', 'cumpleping', 'file-scout', 'cdk-stackmap']);
  assert.deepEqual(filter('', ['bot'], ['games']), []);
});

test('projects with multiple platforms match each of them', () => {
  assert.ok(filter('', ['web']).some((project) => project.slug === 'poke-runner'));
  assert.ok(filter('', ['browser-extension']).some((project) => project.slug === 'poke-runner'));
  assert.ok(filter('', ['mobile']).some((project) => project.slug === 'platoplan'));
});

test('search combines with filters and every project has valid classifications', () => {
  assert.deepEqual(filter('json', ['vscode'], ['development']).map((project) => project.slug), ['json-lens']);
  assert.deepEqual(filter('json', ['web'], ['development']), []);
  for (const project of projectsNewestFirst) {
    assert.ok(project.platforms.length && project.topics.length, project.slug);
    for (const platform of project.platforms) assert.ok(platformLabels[platform], `${project.slug}: ${platform}`);
    for (const topic of project.topics) assert.ok(topicLabels[topic], `${project.slug}: ${topic}`);
  }
});
