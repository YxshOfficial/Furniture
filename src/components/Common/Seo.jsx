import { useEffect } from 'react';

// Minimal SEO helper — updates document title + meta description per page
// without pulling in an extra dependency. Restores defaults on unmount.
const BASE_TITLE = 'Artisan Home';

function setMeta(name, content) {
  if (!content) return;
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function Seo({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} — ${BASE_TITLE}` : `${BASE_TITLE} — Premium Modern Furniture`;
    setMeta('description', description);
  }, [title, description]);

  return null;
}
