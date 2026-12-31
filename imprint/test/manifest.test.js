'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'yeetsoft.json'), 'utf8'));

test('the manifest is as written', () => {
  assert.deepEqual(manifest, {
    name: 'Imprint',
    blurb: 'Design a book cover, export the print-ready PDF.',
    group: 'paperwork',
    uses: ['hand-over'],
  });
});

test('only allowed keys are present', () => {
  const allowed = ['name', 'blurb', 'deploy', 'listed', 'featured', 'ci', 'group', 'uses'];
  for (const key of Object.keys(manifest)) assert.ok(allowed.includes(key), `unexpected key: ${key}`);
});
