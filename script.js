document.getElementById('year').textContent = String(new Date().getFullYear());

const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = themeToggle.querySelector('.theme-icon path');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const icons = {
  dark: 'M20.2 15.3A8.3 8.3 0 0 1 8.7 3.8 8.5 8.5 0 1 0 20.2 15.3Z',
  light: 'M12 3v2m0 14v2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42M3 12h2m14 0h2M5.64 18.36l1.42-1.42m9.88-9.88 1.42-1.42M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z'
};

function syncThemeControl() {
  const isDark = document.documentElement.dataset.theme === 'dark';
  themeIcon.setAttribute('d', icons[isDark ? 'dark' : 'light']);
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} mode`);
  themeToggle.title = `${isDark ? 'Dark' : 'Light'} mode is on`;
  themeMeta.setAttribute('content', isDark ? '#071522' : '#f6f8fb');
}

syncThemeControl();
themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  themeToggle.classList.add('is-changing');
  window.setTimeout(() => {
    document.documentElement.dataset.theme = nextTheme;
    syncThemeControl();
    try {
      localStorage.setItem('portfolio-theme', nextTheme);
    } catch {
      // Theme still works for this page load if storage is unavailable.
    }
    themeToggle.classList.remove('is-changing');
  }, 130);
});
