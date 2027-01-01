const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');

const navbar = readFileSync(
  join(__dirname, '../layouts/partials/navbar.html'),
  'utf8'
);
const script = navbar.match(/<script>([\s\S]*?)<\/script>/)[1];

function disabledLinks(path, base = '/') {
  const element = (pathname) => ({
    pathname,
    style: {},
    classes: [],
    classList: { add(name) { this.owner.classes.push(name); } },
    addEventListener() {},
  });
  const elements = {};
  const find = (selector) => {
    if (!elements[selector]) {
      const href = navbar.match(
        new RegExp(`id="${selector.slice(1)}"[^>]*href="{{ "([^"]+)" \\| relURL }}"`)
      );
      elements[selector] = element(href ? base + href[1] : '');
      elements[selector].classList.owner = elements[selector];
    }
    return elements[selector];
  };

  runInNewContext(script, {
    document: {
      body: element(''),
      cookie: '',
      querySelector: find,
      querySelectorAll: () => [],
      getElementById: (id) => find(`#${id}`),
      addEventListener() {},
    },
    window: { location: { pathname: path } },
    fetch: async () => ({ status: 401 }),
  });

  return ['#cloud', '#kanvas'].filter((id) => {
    const { classes, style } = find(id);
    assert.equal(classes.includes('current'), style.pointerEvents === 'none');
    return classes.includes('current');
  });
}

test('Cloud and Kanvas links are marked current inside their own section', () => {
  for (const base of ['/', '/pr-preview/pr-1/']) {
    assert.deepEqual(disabledLinks(`${base}cloud/`, base), ['#cloud']);
    assert.deepEqual(disabledLinks(`${base}cloud/concepts/`, base), ['#cloud']);
    assert.deepEqual(disabledLinks(`${base}kanvas/`, base), ['#kanvas']);
    assert.deepEqual(disabledLinks(`${base}kanvas/designer/`, base), ['#kanvas']);
  }
});

test('Cloud and Kanvas links stay clickable on pages outside their section', () => {
  for (const base of ['/', '/pr-preview/pr-1/']) {
    for (const path of [
      '',
      'videos/',
      'videos/features/cloud/',
      'videos/features/cloud/white-label/',
      'videos/features/kanvas/',
      'tags/cloud/',
    ]) {
      assert.deepEqual(disabledLinks(base + path, base), [], base + path);
    }
  }
});
