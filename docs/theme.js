// Loaded before styles so both the page and the first scene use the chosen theme.
(() => {
  const key = 'shtuka-observatory.theme.v1';
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  const chrome = document.querySelector('meta[name="theme-color"]');
  const lightChrome = chrome.content;
  let storage;
  let choice;
  let button;

  function valid(value) {
    return value === 'dark' || value === 'light' ? value : null;
  }

  try {
    storage = window.localStorage;
    choice = valid(storage.getItem(key));
  } catch { /* The switch still works when storage is unavailable. */ }

  function render() {
    const theme = choice || (system.matches ? 'dark' : 'light');
    if (button) {
      button.setAttribute('aria-checked', String(theme === 'dark'));
      button.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    }
    if (theme === root.dataset.theme) return;
    root.dataset.theme = theme;
    chrome.content = theme === 'dark' ? '#000000' : lightChrome;
    document.dispatchEvent(new CustomEvent('themechange', {detail: theme}));
  }

  function connect() {
    button = document.getElementById('theme-toggle');
    button.addEventListener('click', () => {
      choice = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { storage?.setItem(key, choice); }
      catch { /* Keep the choice for this visit. */ }
      render();
    });
    render();
  }

  render();
  system.addEventListener('change', render);
  window.addEventListener('storage', event => {
    if (event.storageArea !== storage || (event.key !== key && event.key !== null)) return;
    // Clearing site data also clears the explicit preference in other open tabs.
    choice = event.key === null ? null : valid(event.newValue);
    render();
  });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', connect, {once: true});
  } else {
    connect();
  }
})();
