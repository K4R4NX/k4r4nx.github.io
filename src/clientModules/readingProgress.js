// Thin progress line at the top of blog posts: fills as the reader scrolls through the article.
// Shown only on a blog post's own page, not on the blog list, tag pages or the home page.
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

let bar = null;

function article() {
  // Docusaurus marks a single post's page with this class on <html>; lists and tag pages don't get it.
  if (!document.documentElement.classList.contains('blog-post-page')) return null;
  return document.querySelector('main article');
}

function update() {
  const a = article();
  if (!a) {
    if (bar) bar.style.display = 'none';
    return;
  }
  if (!bar) {
    bar = document.createElement('div');
    bar.className = 'reading-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
  }
  const r = a.getBoundingClientRect();
  const total = r.height - window.innerHeight;
  const done = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
  bar.style.display = 'block';
  bar.style.transform = `scaleX(${done})`;
}

if (ExecutionEnvironment.canUseDOM) {
  window.addEventListener('scroll', update, {passive: true});
  window.addEventListener('resize', update);
}

export function onRouteDidUpdate() {
  setTimeout(update, 0);
}
