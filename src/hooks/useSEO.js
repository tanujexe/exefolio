import { useEffect } from 'react';

/**
 * useSEO
 * Dynamically updates document.title, meta descriptions, Open Graph tags,
 * and canonical links during client-side navigation.
 */
export function useSEO({ title, description, canonical }) {
  useEffect(() => {
    // 1. Dynamic document title
    const fullTitle = title
      ? `${title} — Tanuj Agrawal`
      : 'Tanuj Agrawal — AI Engineering Student & Full-Stack Developer';
    document.title = fullTitle;

    // 2. Meta description & social descriptions
    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.name = 'description';
        document.head.appendChild(metaDesc);
      }
      metaDesc.content = description;

      let ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.content = description;

      let twDesc = document.querySelector('meta[name="twitter:description"]');
      if (twDesc) twDesc.content = description;
    }

    // 3. Open Graph & Twitter Titles
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = fullTitle;

    let twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.content = fullTitle;

    // 4. Canonical link
    if (canonical) {
      let canonLink = document.querySelector('link[rel="canonical"]');
      if (!canonLink) {
        canonLink = document.createElement('link');
        canonLink.rel = 'canonical';
        document.head.appendChild(canonLink);
      }
      canonLink.href = canonical;
    }
  }, [title, description, canonical]);
}
