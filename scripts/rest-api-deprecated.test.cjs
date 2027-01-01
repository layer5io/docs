const { test, before } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');

const repoRoot = join(__dirname, '..');
const localHugo = join(repoRoot, 'node_modules', '.bin', 'hugo');
const hugoBin = existsSync(localHugo) ? localHugo : 'hugo';

const fields = (prefix) => ({
  type: 'object',
  properties: {
    [`${prefix}Old`]: { type: 'string', deprecated: true },
    [`${prefix}New`]: { type: 'string', deprecated: false },
    [`${prefix}Plain`]: { type: 'string' },
  },
});
const json = (schema) => ({ content: { 'application/json': { schema } } });

const spec = {
  openapi: '3.0.0',
  tags: [{ name: 'grouped' }, { name: 'extra' }],
  'x-tagGroups': [{ name: 'Group', tags: ['grouped'] }],
  paths: {
    '/grouped': {
      get: {
        'x-internal': ['cloud'],
        tags: ['grouped'],
        summary: 'Old grouped',
        deprecated: true,
        responses: {},
      },
      post: {
        'x-internal': ['cloud'],
        tags: ['grouped'],
        summary: 'Current grouped',
        deprecated: false,
        parameters: [
          { name: 'paramOld', in: 'query', deprecated: true, schema: { type: 'string' } },
          { name: 'paramNew', in: 'query', deprecated: false, schema: { type: 'string' } },
          { name: 'paramPlain', in: 'query', schema: { type: 'string' } },
        ],
        requestBody: json(fields('request')),
        responses: { 200: { description: 'OK', ...json(fields('response')) } },
      },
    },
    '/extra': {
      get: {
        'x-internal': ['cloud'],
        tags: ['extra'],
        summary: 'Old extra',
        deprecated: true,
        responses: {},
      },
      post: {
        'x-internal': ['cloud'],
        tags: ['extra'],
        summary: 'Current extra',
        requestBody: json({ oneOf: [fields('requestVariant')] }),
        responses: { 200: { description: 'OK', ...json({ oneOf: [fields('responseVariant')] }) } },
      },
    },
  },
};

let html;

before(() => {
  const dir = mkdtempSync(join(tmpdir(), 'docs-rest-api-test-'));
  try {
    const partials = join('layouts', 'partials', 'rest-apis');
    cpSync(join(repoRoot, partials), join(dir, partials), { recursive: true });
    mkdirSync(join(dir, 'data'));
    // JSON is valid YAML, so the spec partial reads this like the real file.
    writeFileSync(join(dir, 'data', 'openapi.yml'), JSON.stringify(spec));
    writeFileSync(
      join(dir, 'layouts', 'index.html'),
      '{{ partial "rest-apis/viewer.html" . }}\n'
    );
    writeFileSync(
      join(dir, 'hugo.toml'),
      `baseURL = "https://example.org/"
title = "Test Docs"
disableKinds = ["taxonomy", "term", "RSS", "sitemap", "robotsTXT", "404"]
`
    );
    execFileSync(hugoBin, ['-s', dir, '-d', join(dir, 'public')], { stdio: 'pipe' });
    html = readFileSync(join(dir, 'public', 'index.html'), 'utf8');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

function isMarked(pattern, name) {
  const match = html.match(pattern);
  assert.ok(match, `${name} is rendered`);
  return match[0].includes('rest-api-chip--deprecated');
}

const menuLink = (id) =>
  isMarked(new RegExp(`<a\\s+href="#${id}"[\\s\\S]*?</a>`), `menu link ${id}`);
const panelHeader = (id) =>
  isMarked(
    new RegExp(`<article[^>]*data-operation-id="${id}"[\\s\\S]*?</h2>`),
    `panel ${id}`
  );
const tableRow = (name) =>
  isMarked(new RegExp(`<td><code>${name}</code>[\\s\\S]*?</tr>`), `row ${name}`);

for (const [place, tag] of [
  ['grouped resources', 'grouped'],
  ['additional resources', 'extra'],
]) {
  test(`menu marks deprecated endpoints in ${place}`, () => {
    assert.equal(menuLink(`get-${tag}`), true);
    assert.equal(menuLink(`post-${tag}`), false);
  });
}

test('endpoint panel marks deprecated endpoints', () => {
  assert.equal(panelHeader('get-grouped'), true);
  assert.equal(panelHeader('post-grouped'), false);
  assert.equal(panelHeader('get-extra'), true);
  assert.equal(panelHeader('post-extra'), false);
});

for (const [place, prefix] of [
  ['parameters', 'param'],
  ['request body fields', 'request'],
  ['request body variant fields', 'requestVariant'],
  ['response fields', 'response'],
  ['response variant fields', 'responseVariant'],
]) {
  test(`tables mark deprecated ${place}`, () => {
    assert.equal(tableRow(`${prefix}Old`), true);
    assert.equal(tableRow(`${prefix}New`), false);
    assert.equal(tableRow(`${prefix}Plain`), false);
  });
}
