import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('./pagefind-search.js', import.meta.url), 'utf8');

function createHarness({ pagefindAvailable = true, platform = 'MacIntel' } = {}) {
  const listeners = {};
  const bodyClasses = new Set();
  const focusCalls = [];
  let searchInputFocused = false;
  let searchInputSelected = false;
  let pagefindOptions = null;

  const previousEl = {
    focus: () => focusCalls.push('previous'),
  };

  const searchInput = {
    focus: () => { searchInputFocused = true; },
    select: () => { searchInputSelected = true; },
  };

  const container = { innerHTML: '' };
  const attrs = {
    'data-pagefind-bundle-path': '/pagefind/',
    'data-pagefind-show-sub-results': 'true',
    'data-pagefind-show-images': 'false',
    'data-pagefind-excerpt-length': '30',
    'data-pagefind-placeholder': 'Search documentation...',
    'data-pagefind-reset-styles': 'false',
  };

  const modal = {
    hidden: true,
    getAttribute: (k) => attrs[k] ?? null,
    querySelectorAll: () => [],
    querySelector: (sel) => (sel === '.pagefind-ui__search-input' ? searchInput : null),
  };

  const document = {
    activeElement: previousEl,
    body: {
      classList: {
        add: (c) => bodyClasses.add(c),
        remove: (c) => bodyClasses.delete(c),
      },
    },
    getElementById: (id) => {
      if (id === 'pagefind-search-modal') return modal;
      if (id === 'pagefind-search-container') return container;
      return null;
    },
    querySelectorAll: () => [],
    addEventListener: (event, cb) => {
      listeners[event] = cb;
    },
  };

  const windowObj = {};
  if (pagefindAvailable) {
    windowObj.PagefindUI = function (opts) {
      pagefindOptions = opts;
    };
  }

  vm.runInNewContext(source, {
    document,
    window: windowObj,
    navigator: { platform },
    requestAnimationFrame: (fn) => fn(),
  });

  function dispatchKey(opts) {
    let prevented = false;
    listeners.keydown({
      metaKey: false,
      ctrlKey: false,
      altKey: false,
      target: { tagName: 'BODY', isContentEditable: false },
      preventDefault: () => { prevented = true; },
      ...opts,
    });
    return prevented;
  }

  return {
    modal,
    container,
    bodyClasses,
    focusCalls,
    dispatchKey,
    getPagefindOptions: () => pagefindOptions,
    wasInputFocused: () => searchInputFocused && searchInputSelected,
  };
}

test('Cmd+K / Ctrl+K toggles the search modal and restores focus on close', () => {
  const h = createHarness();
  assert.equal(h.modal.hidden, true);

  assert.equal(h.dispatchKey({ key: 'k', metaKey: true }), true);
  assert.equal(h.modal.hidden, false);
  assert.equal(h.bodyClasses.has('pagefind-modal-open'), true);
  assert.equal(h.wasInputFocused(), true);
  assert.equal(h.getPagefindOptions().bundlePath, '/pagefind/');

  assert.equal(h.dispatchKey({ key: 'k', ctrlKey: true }), true);
  assert.equal(h.modal.hidden, true);
  assert.equal(h.bodyClasses.has('pagefind-modal-open'), false);
  assert.deepEqual(h.focusCalls, ['previous']);
});

test('Esc closes the modal when open', () => {
  const h = createHarness();
  h.dispatchKey({ key: 'k', metaKey: true });
  assert.equal(h.modal.hidden, false);

  assert.equal(h.dispatchKey({ key: 'Escape' }), true);
  assert.equal(h.modal.hidden, true);
});

test('"/" opens search outside editable fields and ignores inputs', () => {
  const h = createHarness();

  assert.equal(
    h.dispatchKey({ key: '/', target: { tagName: 'INPUT', isContentEditable: false } }),
    false
  );
  assert.equal(h.modal.hidden, true);

  assert.equal(
    h.dispatchKey({ key: '/', target: { tagName: 'DIV', isContentEditable: true } }),
    false
  );
  assert.equal(h.modal.hidden, true);

  assert.equal(h.dispatchKey({ key: '/' }), true);
  assert.equal(h.modal.hidden, false);
});

test('shows fallback message when PagefindUI is unavailable', () => {
  const h = createHarness({ pagefindAvailable: false });
  h.dispatchKey({ key: 'k', metaKey: true });
  assert.match(h.container.innerHTML, /Search index is not available yet/);
});

test('is harmless when search modal is absent', () => {
  vm.runInNewContext(source, {
    document: { getElementById: () => null },
  });
});
