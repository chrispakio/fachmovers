export function updatePageMeta(title: string, description: string, path: string) {
  document.title = `${title} | Fach Movers & Logistics`;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('content', content);
    }
  };

  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:title"]', `${title} | Fach Movers & Logistics`);
  setMeta('meta[property="og:description"]', description);
  setMeta('meta[name="twitter:title"]', `${title} | Fach Movers & Logistics`);
  setMeta('meta[name="twitter:description"]', description);

  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = `${window.location.origin}${path}`;
}
