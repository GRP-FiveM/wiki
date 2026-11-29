const themeControl = document.querySelector('#wiki-theme');
const themeRoot = document.documentElement;

themeControl.value = themeRoot.dataset.theme || 'system';
themeControl.closest('label').hidden = false;

themeControl.addEventListener('change', () => {
  const theme = themeControl.value;
  if (theme === 'system') {
    delete themeRoot.dataset.theme;
  } else {
    themeRoot.dataset.theme = theme;
  }
  try {
    localStorage.setItem('riva-wiki-theme', theme);
  } catch (_) {}
});
