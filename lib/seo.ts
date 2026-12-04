import type { Metadata } from 'next';

type PageOpenGraphInput = {
  title: string;
  description: string;
  /** Public path of the page, e.g. "/host". Must match the page's canonical. */
  path: string;
};

/** Compressed 1200x630 share image. The full home-hero.png stays on the homepage. */
export const defaultShareImage = {
  url: '/images/og-share.jpg',
  width: 1200,
  height: 630,
  alt: 'Jessie Faber sitting with a warm mug of coffee',
};

/** Compressed 1200x630 stand-in for the on-page PNOE.png, used in JSON-LD. */
export const businessImagePath = '/images/og-pnoe.jpg';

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
    images: [defaultShareImage],
  };
}
