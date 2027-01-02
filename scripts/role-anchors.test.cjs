const { test } = require('node:test');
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
const { runInNewContext } = require('node:vm');

const repoRoot = join(__dirname, '..');
const localHugo = join(repoRoot, 'node_modules', '.bin', 'hugo');
const hugoBin = existsSync(localHugo) ? localHugo : 'hugo';

const shortcode = join('layouts', 'shortcodes', 'csvtable-roles.html');
const permissionsCsv = join('static', 'data', 'csv', 'keys.csv');
const rolesPage = readFileSync(
  join(repoRoot, 'content/en/cloud/concepts/identity-and-security/roles/_index.md'),
  'utf8'
);

function renderRoles() {
  const dir = mkdtempSync(join(tmpdir(), 'docs-role-anchors-test-'));
  try {
    for (const file of [shortcode, permissionsCsv]) {
      cpSync(join(repoRoot, file), join(dir, file));
    }
    mkdirSync(join(dir, 'content'));
    writeFileSync(join(dir, 'layouts', 'index.html'), '{{ .Content }}');
    writeFileSync(join(dir, 'content', '_index.md'), '---\ntitle: "Roles"\n---\n{{< csvtable-roles >}}\n');
    writeFileSync(
      join(dir, 'hugo.toml'),
      'baseURL = "https://example.org/"\ndisableKinds = ["taxonomy", "term", "RSS", "sitemap"]\n'
    );
    execFileSync(hugoBin, ['-s', dir, '-d', join(dir, 'public')], { stdio: 'pipe' });
    return readFileSync(join(dir, 'public', 'index.html'), 'utf8');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const html = renderRoles();

// Runs the shortcode's script on a page whose "Roles" tab holds `headingId`.
function openPage(hash, headingId) {
  const calls = [];
  const events = {};
  const tab = {};
  const pane = { id: 'tabs-00-02' };
  const table = { closest: selector => (selector === '.tab-pane' ? pane : null) };
  const heading = {
    closest: selector => (selector === '.csvtable-div' ? table : null),
    scrollIntoView: () => calls.push('scroll'),
  };
  const window = {
    location: { hash },
    addEventListener(name, fn) { events[name] = fn; },
  };
  runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)?.[1] ?? '', {
    window,
    document: {
      getElementById: id => (id === headingId ? heading : null),
      querySelector: selector => (selector === '[data-bs-target="#tabs-00-02"]' ? tab : null),
    },
    bootstrap: {
      Tab: { getOrCreateInstance: el => ({ show: () => calls.push(el === tab ? 'show' : 'other') }) },
    },
  });
  return { calls, events, window };
}

test('every role link points to a heading in the permissions table', () => {
  const ids = [...html.matchAll(/<h2 id="([^"]+)"/g)].map(match => match[1]);
  const linked = [...rolesPage.matchAll(/default-permissions\/#([^'"]+)/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(linked.length, 4);
  assert.deepEqual(linked.filter(id => !ids.includes(id)), []);
});

test('a link to a role opens its tab, on load and on a later hash change', () => {
  const page = openPage('#org-admin-role', 'org-admin-role');
  page.events.load?.();
  assert.deepEqual(page.calls, ['show', 'scroll']);
  page.events.hashchange?.();
  assert.deepEqual(page.calls, ['show', 'scroll', 'show', 'scroll']);
});

test('no hash or an unrelated hash leaves the tabs alone', () => {
  for (const hash of ['', '#', '#default-roles']) {
    const page = openPage(hash, 'org-admin-role');
    page.events.load?.();
    assert.deepEqual(page.calls, []);
  }
});
