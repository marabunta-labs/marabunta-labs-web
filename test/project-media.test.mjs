import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { projects } from '../app/projects/data.ts';

test('every project has visual media backed by local files', () => {
  for (const project of projects) {
    assert.ok(project.media || project.screenshot, `${project.slug} has no visual media`);
    const sources = project.media
      ? [project.media.src, project.media.poster]
      : [project.screenshot.src];
    for (const source of sources) {
      assert.ok(source.startsWith('/media/'), `${project.slug}: unexpected media path ${source}`);
      assert.ok(existsSync(join(process.cwd(), 'public', source)), `${project.slug}: missing ${source}`);
    }
    if (project.screenshot) assert.ok(project.screenshot.alt && project.screenshot.caption, project.slug);
  }
});
