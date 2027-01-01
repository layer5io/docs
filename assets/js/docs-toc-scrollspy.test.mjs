import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('./docs-toc-scrollspy.js', import.meta.url), 'utf8');

function makeLink(href) {
  const attrs = { href };
  return {
    getAttribute: (k) => attrs[k] ?? null,
    setAttribute: (k, v) => { attrs[k] = v; },
    removeAttribute: (k) => { delete attrs[k]; },
    ariaCurrent: () => attrs['aria-current'] ?? null,
  };
}

test('sets aria-current="location" on the topmost intersecting heading link', () => {
  const linkA = makeLink('#download');
  const linkB = makeLink('#install');
  const headingA = { id: 'download' };
  const headingB = { id: 'install' };
  let observerCallback = null;

  class MockIntersectionObserver {
    constructor(cb) { observerCallback = cb; }
    observe() {}
  }

  const toc = { querySelectorAll: () => [linkA, linkB] };
  const byId = {
    TableOfContents: toc,
    download: headingA,
    install: headingB,
  };

  vm.runInNewContext(source, {
    document: { getElementById: (id) => byId[id] ?? null },
    IntersectionObserver: MockIntersectionObserver,
  });

  observerCallback([
    { isIntersecting: true, target: headingB, boundingClientRect: { top: 200 } },
    { isIntersecting: true, target: headingA, boundingClientRect: { top: 50 } },
  ]);
  assert.equal(linkA.ariaCurrent(), 'location');
  assert.equal(linkB.ariaCurrent(), null);

  observerCallback([
    { isIntersecting: false, target: headingA, boundingClientRect: { top: -120 } },
    { isIntersecting: true, target: headingB, boundingClientRect: { top: 40 } },
  ]);
  assert.equal(linkA.ariaCurrent(), null);
  assert.equal(linkB.ariaCurrent(), 'location');
});

test('is harmless when TableOfContents or IntersectionObserver is absent', () => {
  vm.runInNewContext(source, {
    document: { getElementById: () => null },
  });
});

test('skips links with malformed percent-encoded hrefs without throwing', () => {
  const badLink = makeLink('#bad%E0%A4%A');
  const goodLink = makeLink('#install');
  const heading = { id: 'install' };
  let observerCallback = null;

  class MockIntersectionObserver {
    constructor(cb) { observerCallback = cb; }
    observe() {}
  }

  const toc = { querySelectorAll: () => [badLink, goodLink] };
  const byId = { TableOfContents: toc, install: heading };

  vm.runInNewContext(source, {
    document: { getElementById: (id) => byId[id] ?? null },
    IntersectionObserver: MockIntersectionObserver,
  });

  observerCallback([
    { isIntersecting: true, target: heading, boundingClientRect: { top: 40 } },
  ]);
  assert.equal(goodLink.ariaCurrent(), 'location');
  assert.equal(badLink.ariaCurrent(), null);
});

test('keeps the topmost heading active across separate observer batches', () => {
  const linkA = makeLink('#download');
  const linkB = makeLink('#install');
  const headingA = { id: 'download' };
  const headingB = { id: 'install' };
  let observerCallback = null;

  class MockIntersectionObserver {
    constructor(cb) { observerCallback = cb; }
    observe() {}
  }

  const toc = { querySelectorAll: () => [linkA, linkB] };
  const byId = {
    TableOfContents: toc,
    download: headingA,
    install: headingB,
  };

  vm.runInNewContext(source, {
    document: { getElementById: (id) => byId[id] ?? null },
    IntersectionObserver: MockIntersectionObserver,
  });

  observerCallback([
    { isIntersecting: true, target: headingA, boundingClientRect: { top: 50 } },
  ]);
  assert.equal(linkA.ariaCurrent(), 'location');
  assert.equal(linkB.ariaCurrent(), null);

  observerCallback([
    { isIntersecting: true, target: headingB, boundingClientRect: { top: 200 } },
  ]);
  assert.equal(linkA.ariaCurrent(), 'location');
  assert.equal(linkB.ariaCurrent(), null);

  observerCallback([
    { isIntersecting: false, target: headingA, boundingClientRect: { top: -120 } },
  ]);
  assert.equal(linkA.ariaCurrent(), null);
  assert.equal(linkB.ariaCurrent(), 'location');
});

test('keeps the topmost heading active when a lower heading enters after scrolling', () => {
  const linkA = makeLink('#download');
  const linkB = makeLink('#install');
  const headingA = { id: 'download' };
  const headingB = { id: 'install' };
  let observerCallback = null;

  class MockIntersectionObserver {
    constructor(cb) { observerCallback = cb; }
    observe() {}
  }

  const toc = { querySelectorAll: () => [linkA, linkB] };
  const byId = {
    TableOfContents: toc,
    download: headingA,
    install: headingB,
  };

  vm.runInNewContext(source, {
    document: { getElementById: (id) => byId[id] ?? null },
    IntersectionObserver: MockIntersectionObserver,
  });

  observerCallback([
    { isIntersecting: true, target: headingA, boundingClientRect: { top: 345 } },
    { isIntersecting: false, target: headingB, boundingClientRect: { top: 435 } },
  ]);
  assert.equal(linkA.ariaCurrent(), 'location');

  // Scrolling 107px moves A to 238 without a new entry; only B is reported.
  observerCallback([
    { isIntersecting: true, target: headingB, boundingClientRect: { top: 328 } },
  ]);
  assert.equal(linkA.ariaCurrent(), 'location');
  assert.equal(linkB.ariaCurrent(), null);

  observerCallback([
    { isIntersecting: false, target: headingA, boundingClientRect: { top: 40 } },
  ]);
  assert.equal(linkA.ariaCurrent(), null);
  assert.equal(linkB.ariaCurrent(), 'location');
});
