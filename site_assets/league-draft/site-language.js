document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('language');
  const current = () => document.documentElement.lang.startsWith('zh') ? 'zh' : 'en';
  const requested = new URLSearchParams(location.search).get('lang');
  if (['zh', 'en'].includes(requested) && current() !== requested) toggle.click();

  function updateReturnLink() {
    const owner = document.querySelector('a.project-owner');
    if (owner) owner.href = current() === 'zh' ? '/?lang=zh' : '/en/';
  }
  updateReturnLink();
  toggle.addEventListener('click', () => {
    updateReturnLink();
    const url = new URL(location.href);
    url.searchParams.set('lang', current());
    history.replaceState(null, '', url);
  });
});
