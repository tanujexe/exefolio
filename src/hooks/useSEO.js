import { useEffect } from 'react';

function setMetaTag(selector, attrName, attrValue, content) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * useSEO
 * Dynamically updates document.title, meta descriptions, robots directives,
 * Open Graph / Twitter tags, and canonical links during client-side navigation.
 */
export function useSEO({ title, description, canonical, type = 'website', noindex = false }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} — Tanuj Agrawal`
      : 'Tanuj Agrawal — AI Engineering Student & Full-Stack Developer';
    document.title = fullTitle;

    if (description) {
      setMetaTag('meta[name="description"]', 'name', 'description', description);
      setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
      setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    }

    setMetaTag('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', type);

    const robotsValue = noindex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
    setMetaTag('meta[name="robots"]', 'name', 'robots', robotsValue);
    setMetaTag('meta[name="googlebot"]', 'name', 'googlebot', robotsValue);

    if (canonical) {
      setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonical);
      let canonLink = document.querySelector('link[rel="canonical"]');
      if (!canonLink) {
        canonLink = document.createElement('link');
        canonLink.rel = 'canonical';
        document.head.appendChild(canonLink);
      }
      canonLink.href = canonical;
    }
  }, [title, description, canonical, type, noindex]);
}
