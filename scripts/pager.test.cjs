const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const {
  copyFileSync,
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

function extractPagerLinks(html) {
  const prevMatch = html.match(
    /class="pagination-nav__link pagination-nav__link--prev"\s+href="([^"]+)"/
  );
  const nextMatch = html.match(
    /class="pagination-nav__link pagination-nav__link--next"\s+href="([^"]+)"/
  );
  return {
    prev: prevMatch ? prevMatch[1] : null,
    next: nextMatch ? nextMatch[1] : null,
  };
}

function buildFixture() {
  const dir = mkdtempSync(join(tmpdir(), 'docs-pager-test-'));
  try {
    mkdirSync(join(dir, 'layouts', 'partials'), { recursive: true });
    mkdirSync(join(dir, 'layouts', '_default'), { recursive: true });

    copyFileSync(
      join(repoRoot, 'layouts', 'partials', 'pager.html'),
      join(dir, 'layouts', 'partials', 'pager.html')
    );

    const minimalLayout = '<!doctype html><html><body>{{ partial "pager.html" . }}</body></html>\n';
    writeFileSync(join(dir, 'layouts', 'index.html'), minimalLayout);
    writeFileSync(join(dir, 'layouts', '_default', 'list.html'), minimalLayout);
    writeFileSync(join(dir, 'layouts', '_default', 'single.html'), minimalLayout);

    writeFileSync(
      join(dir, 'hugo.toml'),
      `baseURL = "https://example.org/"
title = "Test Docs"
disableKinds = ["taxonomy", "term", "RSS", "sitemap", "robotsTXT", "404"]
`
    );

    mkdirSync(join(dir, 'content', 'docs', 'sec-a'), { recursive: true });
    mkdirSync(join(dir, 'content', 'docs', 'sec-b'), { recursive: true });

    writeFileSync(
      join(dir, 'content', '_index.md'),
      '---\ntitle: "Home"\n---\n'
    );
    writeFileSync(
      join(dir, 'content', 'docs', '_index.md'),
      '---\ntitle: "Docs"\nweight: 1\n---\n'
    );
    writeFileSync(
      join(dir, 'content', 'docs', 'sec-a', '_index.md'),
      '---\ntitle: "Section A"\nweight: 1\n---\n'
    );
    writeFileSync(
      join(dir, 'content', 'docs', 'sec-a', 'page-a1.md'),
      '---\ntitle: "Page A1"\nweight: 1\n---\n'
    );
    writeFileSync(
      join(dir, 'content', 'docs', 'sec-a', 'page-a2.md'),
      '---\ntitle: "Page A2"\nweight: 2\n---\n'
    );
    writeFileSync(
      join(dir, 'content', 'docs', 'sec-b', '_index.md'),
      '---\ntitle: "Section B"\nweight: 2\n---\n'
    );
    writeFileSync(
      join(dir, 'content', 'docs', 'sec-b', 'page-b1.md'),
      '---\ntitle: "Page B1"\nweight: 1\n---\n'
    );
    writeFileSync(
      join(dir, 'content', 'docs', 'sec-b', 'page-b2.md'),
      '---\ntitle: "Page B2"\nweight: 2\n---\n'
    );
    writeFileSync(
      join(dir, 'content', 'docs', 'sec-b', 'hidden-page.md'),
      '---\ntitle: "Hidden Page"\nweight: 3\nhidden: true\n---\n'
    );

    execFileSync(hugoBin, ['-s', dir, '-d', join(dir, 'public')], {
      stdio: 'pipe',
    });

    const readLinks = (...segments) =>
      extractPagerLinks(
        readFileSync(join(dir, 'public', ...segments, 'index.html'), 'utf8')
      );

    return {
      home: readLinks(),
      docs: readLinks('docs'),
      secA: readLinks('docs', 'sec-a'),
      pageA1: readLinks('docs', 'sec-a', 'page-a1'),
      pageA2: readLinks('docs', 'sec-a', 'page-a2'),
      secB: readLinks('docs', 'sec-b'),
      pageB1: readLinks('docs', 'sec-b', 'page-b1'),
      pageB2: readLinks('docs', 'sec-b', 'page-b2'),
      hiddenPage: readLinks('docs', 'sec-b', 'hidden-page'),
    };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test('pager omits Next link on the last visible page', () => {
  const pages = buildFixture();

  assert.deepEqual(pages.pageB2, {
    prev: '/docs/sec-b/page-b1/',
    next: null,
  });
});

test('pager links previous and next pages across sections in traversal order', () => {
  const pages = buildFixture();

  assert.deepEqual(pages.home, { prev: null, next: '/docs/' });
  assert.deepEqual(pages.docs, { prev: '/', next: '/docs/sec-a/' });
  assert.deepEqual(pages.secA, { prev: '/docs/', next: '/docs/sec-a/page-a1/' });
  assert.deepEqual(pages.pageA1, { prev: '/docs/sec-a/', next: '/docs/sec-a/page-a2/' });
  assert.deepEqual(pages.pageA2, { prev: '/docs/sec-a/page-a1/', next: '/docs/sec-b/' });
  assert.deepEqual(pages.secB, { prev: '/docs/sec-a/page-a2/', next: '/docs/sec-b/page-b1/' });
  assert.deepEqual(pages.pageB1, { prev: '/docs/sec-b/', next: '/docs/sec-b/page-b2/' });
});

test('pager renders no links on a hidden page outside traversal', () => {
  const pages = buildFixture();

  assert.deepEqual(pages.hiddenPage, { prev: null, next: null });
});
