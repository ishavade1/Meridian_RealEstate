import { useEffect } from 'react';

/**
 * Minimal SEO helper — sets the document title and meta description on mount.
 * Avoids pulling in react-helmet-async as a dependency for this project's scope.
 */
export function Helmet({ title, description }) {
  useEffect(() => {
    if (title) document.title = title;
    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
}
