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

function buildFixture({ limitSectionsToml = '' } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'docs-llms-test-'));
  try {
    mkdirSync(join(dir, 'layouts'), { recursive: true });
    copyFileSync(
      join(repoRoot, 'layouts', 'index.llms'),
      join(dir, 'layouts', 'index.llms')
    );
    copyFileSync(
      join(repoRoot, 'layouts', 'index.llmsfull'),
      join(dir, 'layouts', 'index.llmsfull')
    );

    writeFileSync(
      join(dir, 'hugo.toml'),
      `baseURL = "https://example.org/"
title = "Test Docs"
disableKinds = ["taxonomy", "term", "RSS", "sitemap", "robotsTXT", "404"]

[outputs]
  home = ["llms", "llmsfull"]

[outputFormats.llms]
  baseName = "llms"
  mediaType = "text/plain"
  isPlainText = true
  notAlternative = true

[outputFormats.llmsfull]
  baseName = "llms-full"
  mediaType = "text/plain"
  isPlainText = true
  notAlternative = true

[params.llms]
  generate_llms_txt = true
  generate_llms_full_txt = true
  exclude = []
${limitSectionsToml}
`
    );

    const relDir = join(dir, 'content', 'kanvas', 'reference', 'releases');
    mkdirSync(relDir, { recursive: true });
    writeFileSync(
      join(dir, 'content', 'kanvas', '_index.md'),
      '---\ntitle: "Kanvas"\n---\n'
    );
    writeFileSync(
      join(relDir, '_index.md'),
      '---\ntitle: "Releases"\n---\n'
    );

    for (let i = 1; i <= 7; i++) {
      const day = String(i).padStart(2, '0');
      writeFileSync(
        join(relDir, `v0.${i}.0.md`),
        `---\ntitle: "v0.${i}.0"\ndate: 2026-01-${day}\n---\nRelease notes for v0.${i}.0\n`
      );
    }

    const shortDir = join(dir, 'content', 'cloud', 'reference', 'releases');
    mkdirSync(shortDir, { recursive: true });
    writeFileSync(
      join(dir, 'content', 'cloud', '_index.md'),
      '---\ntitle: "Cloud"\n---\n'
    );
    writeFileSync(
      join(shortDir, '_index.md'),
      '---\ntitle: "Cloud Releases"\n---\n'
    );
    for (let i = 1; i <= 2; i++) {
      writeFileSync(
        join(shortDir, `c0.${i}.0.md`),
        `---\ntitle: "c0.${i}.0"\ndate: 2026-02-0${i}\n---\nCloud release c0.${i}.0\n`
      );
    }

    execFileSync(hugoBin, ['-s', dir, '-d', join(dir, 'public')], {
      stdio: 'pipe',
    });

    return {
      llms: readFileSync(join(dir, 'public', 'llms.txt'), 'utf8'),
      llmsFull: readFileSync(join(dir, 'public', 'llms-full.txt'), 'utf8'),
    };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test('llms-full.txt and llms.txt keep only the newest N pages per params.llms.limit_sections', () => {
  const { llms, llmsFull } = buildFixture({
    limitSectionsToml: `
  [params.llms.limit_sections]
    "/kanvas/reference/releases/" = 3
    "/cloud/reference/releases/" = 5
    "/nonexistent/section/" = 2
`,
  });

  for (const out of [llms, llmsFull]) {
    assert.match(out, /v0\.7\.0/);
    assert.match(out, /v0\.6\.0/);
    assert.match(out, /v0\.5\.0/);
    assert.doesNotMatch(out, /v0\.4\.0/);
    assert.doesNotMatch(out, /v0\.1\.0/);
    // Section with fewer pages than limit keeps all pages
    assert.match(out, /c0\.2\.0/);
    assert.match(out, /c0\.1\.0/);
  }
});

test('llms-full.txt and llms.txt include all pages when params.llms.limit_sections is omitted', () => {
  const { llms, llmsFull } = buildFixture();

  for (const out of [llms, llmsFull]) {
    for (let i = 1; i <= 7; i++) {
      assert.match(out, new RegExp(`v0\\.${i}\\.0`));
    }
  }
});
