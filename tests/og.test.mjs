import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugFor, frontmatter, formatDate } from '../scripts/og.mjs';

test('slug matches Astro ids', () => {
  assert.equal(slugFor('from-a-team.md'), 'from-a-team');
  assert.equal(slugFor('whereabouts/index.mdx'), 'whereabouts');
  assert.equal(slugFor('Series/Part-1.md'), 'series/part-1');
});
test('frontmatter reads title, date and draft', () => {
  const fm = frontmatter('---\ntitle: "Keys: a post"\ndate: 2026-10-29\ndraft: false\n---\nBody');
  assert.deepEqual(fm, { title: 'Keys: a post', date: '2026-10-29', draft: 'false' });
});
test('date is British long form', () => assert.equal(formatDate('2026-10-29'), '29 October 2026'));
