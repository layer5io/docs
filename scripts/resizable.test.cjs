const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');

const script = readFileSync(join(__dirname, '../assets/js/resizable.js'), 'utf8');

function panel(key, width) {
  const events = {};
  const handle = {
    addEventListener(name, fn) { events[name] = fn; },
    setAttribute(name, value) { this[name] = value; },
  };
  return {
    dataset: { resizableKey: key, resizableDefault: width },
    style: { setProperty(name, value) { this[name] = value; } },
    querySelector: () => handle,
    handle,
    events,
  };
}

function page(localStorage) {
  const panels = [panel('nav', '260'), panel('toc', '240')];
  runInNewContext(script, {
    document: { readyState: 'complete', querySelectorAll: () => panels },
    getComputedStyle: el => ({ width: el.style['--resizable-w'] }),
    localStorage,
  });
  return panels;
}

test('blocked reads still initialize both resize handles', () => {
  const [nav, toc] = page({ getItem() { throw new Error('SecurityError'); } });
  assert.equal(nav.style['--resizable-w'], '260px');
  assert.equal(toc.style['--resizable-w'], '240px');
  for (const el of [nav, toc]) {
    assert.deepEqual(Object.keys(el.events).sort(), ['dblclick', 'keydown', 'pointerdown']);
  }
});

test('failed writes preserve keyboard resizing and double-click reset', () => {
  const [nav] = page({
    getItem: () => '300',
    setItem() { throw new Error('QuotaExceededError'); },
  });
  nav.events.keydown({ key: 'ArrowRight', preventDefault() {} });
  assert.equal(nav.style['--resizable-w'], '312px');
  assert.equal(nav.handle['aria-valuenow'], '312');
  nav.events.dblclick();
  assert.equal(nav.style['--resizable-w'], '260px');
});

test('missing and empty widths use defaults and changes still persist', () => {
  const saved = new Map([['resizable:toc', '']]);
  const [nav, toc] = page({
    getItem: key => saved.get(key) ?? null,
    setItem: (key, value) => saved.set(key, String(value)),
  });
  assert.equal(nav.style['--resizable-w'], '260px');
  assert.equal(toc.style['--resizable-w'], '240px');
  toc.events.keydown({ key: 'ArrowLeft', preventDefault() {} });
  assert.equal(saved.get('resizable:toc'), '228');
});
