const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');
const lunr = require('lunr');

const script = readFileSync(join(__dirname, '../assets/js/offline-search.js'), 'utf8');

const pages = [
  { ref: '/roles/', title: 'Roles', body: 'Assign permissions and roles to a team.' },
  { ref: '/invite/', title: 'Invite a user', body: 'Send an invitation by email.' },
  { ref: '/kanvas/', title: 'Kanvas', body: 'Design and operate infrastructure.' },
  { ref: '/start/', title: 'Getting started', body: 'Create an account.' },
];

// Stands in for a jQuery object: methods the test does not care about return the object itself.
function element(own = {}) {
  const proxy = new Proxy(own, {
    get: (target, key) => (key in target ? target[key] : () => proxy),
  });
  return proxy;
}

// Runs the search box script with the given query and returns the linked pages.
function search(query) {
  const links = [];
  const handlers = {};
  const data = { 'offline-search-base-href': '/', 'offline-search-max-results': 10 };
  const input = element({
    val: () => query,
    data: key => data[key],
    offset: () => ({ top: 0 }),
    on: (name, fn) => { handlers[name] = fn; },
    trigger: name => handlers[name]({ target: input }),
  });
  const $ = (target) => {
    if (target === '.td-search input' || target === input) return input;
    return element({
      ready: fn => fn(),
      scrollTop: () => 0,
      attr(name, value) { links.push(value); return this; },
    });
  };
  let loadIndex;
  $.ajax = () => ({ then: (fn) => { loadIndex = fn; } });
  class Popover {
    static getInstance() {}
    show() {}
  }
  const window = { location: { origin: 'https://docs.layer5.io' } };
  runInNewContext(script, { jQuery: $, document: {}, window, lunr, bootstrap: { Popover }, URL });
  loadIndex(pages);
  return links;
}

test('stop words in a query do not hide matching pages', () => {
  assert.deepEqual(search('roles and permissions'), ['/roles/']);
  assert.deepEqual(search('how to invite a user'), ['/invite/']);
});

test('punctuation around a word does not hide matching pages', () => {
  assert.deepEqual(search('kanvas?'), ['/kanvas/']);
  assert.deepEqual(search('"roles", (permissions)'), ['/roles/']);
  assert.deepEqual(search('roles & permissions'), ['/roles/']);
});

test('every remaining word is still required', () => {
  assert.deepEqual(search('abcde'), []);
  assert.deepEqual(search('roles and abcde'), []);
  assert.deepEqual(search('roles kanvas'), []);
});

test('a leading wildcard still matches the end of a word', () => {
  assert.deepEqual(search('*anvas'), ['/kanvas/']);
  assert.deepEqual(search('operate and *anvas'), ['/kanvas/']);
});

test('a query with only stop words or punctuation is searched as typed', () => {
  assert.deepEqual(search('get'), ['/start/']);
  assert.deepEqual(search('???'), []);
});
