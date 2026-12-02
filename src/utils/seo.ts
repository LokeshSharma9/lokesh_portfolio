import { useEffect } from 'react';

export function useSeo(title: string, description: string, path: string) {
  useEffect(() => {
    document.title = title;
    const url = new URL(
      path,
      import.meta.env.VITE_SITE_URL || window.location.origin,
    ).href;
    for (const [key, value] of Object.entries({
      description,
      'og:title': title,
      'og:description': description,
      'og:url': url,
      'og:type': 'website',
      'og:image': new URL('/social-preview.png', url).href,
      'twitter:card': 'summary_large_image',
    })) {
      const attribute = key.startsWith('og:') ? 'property' : 'name';
      const el =
        document.head.querySelector<HTMLMetaElement>(
          'meta[' + attribute + '="' + key + '"]',
        ) ?? document.createElement('meta');
      el.setAttribute(attribute, key);
      el.content = value;
      if (!el.isConnected) document.head.append(el);
    }
    const canonical =
      document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]') ??
      document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = url;
    if (!canonical.isConnected) document.head.append(canonical);
  }, [title, description, path]);
}

export const homeTitle = 'Lokesh Sharma — Node.js Backend Developer';
export const homeDescription =
  'Lokesh Sharma is a Backend & Full Stack Developer with 2.5+ years of experience building Node.js, NestJS, TypeScript, React.js, Next.js and MongoDB systems.';
