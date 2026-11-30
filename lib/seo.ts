import type { Metadata } from 'next';

type PageOpenGraphInput = {
  title: string;
  description: string;
  /** Public path of the page, e.g. "/host". Must match the page's canonical. */
  path: string;
};

// A page-level openGraph object replaces the layout's whole object, so the shared
// fields (site name, type, share image) are repeated here. Without this, pages
// inherit the homepage's og:title and og:url, which contradicts their canonical.
export function pageOpenGraph({ title, description, path }: PageOpenGraphInput): NonNullable<Metadata['openGraph']> {
  return {
    title,
    description,
    url: path,
    siteName: 'Jessie.Life',
    type: 'website',
    images: [
      {
        url: '/images/home-hero.png',
        width: 1448,
        height: 1086,
        alt: 'Jessie Faber sitting with a warm mug of coffee',
      },
    ],
  };
}
