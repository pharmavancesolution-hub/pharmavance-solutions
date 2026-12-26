import { useEffect } from 'react';

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
  faqs?: { question: string; answer: string }[];
  serviceName?: string;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function SeoHead({
  title,
  description,
  canonicalPath,
  faqs,
  serviceName,
}: SeoHeadProps) {
  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    const url =
      typeof window !== 'undefined'
        ? `${window.location.origin}${canonicalPath ?? window.location.pathname}`
        : '';
    if (url) {
      upsertMeta('property', 'og:url', url);
      let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', url);
    }

    const scriptId = 'pv-route-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const graph: Record<string, unknown>[] = [];
    if (serviceName) {
      graph.push({
        '@type': 'Service',
        name: serviceName,
        description,
        provider: {
          '@type': 'Organization',
          name: 'PharmaVance Solutions',
          email: 'pharmavancesolution@gmail.com',
        },
      });
    } else {
      graph.push({
        '@type': 'Organization',
        name: 'PharmaVance Solutions',
        slogan: 'Quality. Safety. Excellence.',
        email: 'pharmavancesolution@gmail.com',
        description,
      });
    }

    if (faqs && faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      });
    }

    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
    document.head.appendChild(script);
  }, [title, description, canonicalPath, faqs, serviceName]);

  return null;
}
