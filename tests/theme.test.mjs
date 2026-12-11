import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const source = readFileSync(new URL('../docs/theme.js', import.meta.url), 'utf8');
const key = 'shtuka-observatory.theme.v1';

function openPage({dark = false, stored = null, blocked = false} = {}) {
  const window = new EventTarget();
  const document = new EventTarget();
  const media = new EventTarget();
  const button = new EventTarget();
  const chrome = {content: '#f4f3ed'};
  const notifications = [];
  let writes = 0;

  const storage = {
    getItem(name) { assert.equal(name, key); return stored; },
    setItem(name, value) { assert.equal(name, key); writes++; stored = value; }
  };
  Object.defineProperty(window, 'localStorage', {get() {
    if (blocked) throw Error('Storage disabled');
    return storage;
  }});
  media.matches = dark;
  window.matchMedia = query => {
    assert.equal(query, '(prefers-color-scheme: dark)');
    return media;
  };
  document.readyState = 'loading';
  document.documentElement = {dataset: {}};
  document.querySelector = selector => {
    assert.equal(selector, 'meta[name="theme-color"]');
    return chrome;
  };
  document.getElementById = id => {
    assert.equal(id, 'theme-toggle');
    return button;
  };
  button.setAttribute = (k, v) => { button[k] = v; };
  document.addEventListener('themechange', event => notifications.push(event.detail));
  runInNewContext(source, {window, document, CustomEvent});
  return {
    button, chrome, notifications,
    get theme() { return document.documentElement.dataset.theme; },
    get saved() { return stored; },
    get writes() { return writes; },
    ready() { document.dispatchEvent(new Event('DOMContentLoaded')); },
    click() { button.dispatchEvent(new Event('click')); },
    setSystem(matches) { media.matches = matches; media.dispatchEvent(new Event('change')); },
    external(next, changedKey = key) {
      if (changedKey === key || changedKey === null) stored = next;
      const event = Object.assign(new Event('storage'), {key: changedKey, newValue: next, storageArea: storage});
      window.dispatchEvent(event);
    }
  };
}

test('an unconfigured viewer starts light before the controls exist and ignores OS changes', () => {
  const page = openPage({dark: true});
  assert.equal(page.theme, 'light');
  assert.equal(page.chrome.content, '#f4f3ed');
  page.ready();
  page.setSystem(false);
  page.setSystem(true);
  assert.deepEqual(page.notifications, ['light']);
  assert.equal(page.button['aria-checked'], 'false');
  assert.equal(page.saved, null);
  assert.equal(page.writes, 0);
});

test('the binary switch persists either choice and applies it on reload before first paint', () => {
  const page = openPage();
  page.ready();
  page.click();
  assert.equal(page.saved, 'dark');
  assert.equal(page.button['aria-checked'], 'true');
  assert.equal(page.chrome.content, '#000000');
  assert.equal(openPage({stored: page.saved}).theme, 'dark');
  page.setSystem(true);
  page.setSystem(false);
  assert.deepEqual(page.notifications, ['light', 'dark']);
  page.click();
  assert.equal(page.saved, 'light');
  assert.equal(page.button['aria-checked'], 'false');
  assert.equal(page.chrome.content, '#f4f3ed');
  assert.equal(openPage({dark: true, stored: page.saved}).theme, 'light');
  assert.equal(page.writes, 2);
});

test('storage changes sync across tabs and missing or invalid choices restore light', () => {
  const page = openPage({dark: true, stored: 'bad'});
  page.ready();
  assert.equal(page.theme, 'light');
  for (const [value, changedKey] of [['light', key], ['invalid', key], [null, key], [null, null]]) {
    page.external('dark');
    page.external('light', 'unrelated-key');
    assert.equal(page.theme, 'dark');
    page.external(value, changedKey);
    assert.equal(page.theme, 'light');
    assert.equal(page.button['aria-checked'], 'false');
  }
  assert.equal(page.writes, 0);
});

test('a storage-blocked page defaults to light and keeps the selected theme for the visit', () => {
  const page = openPage({dark: true, blocked: true});
  assert.equal(page.theme, 'light');
  page.ready();
  page.click();
  page.setSystem(false);
  assert.equal(page.theme, 'dark');
  assert.equal(page.button['aria-checked'], 'true');
  assert.equal(page.writes, 0);
});
