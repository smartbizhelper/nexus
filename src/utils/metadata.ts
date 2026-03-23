import { Metadata } from 'next';

const TITLE = 'SCLADE | Business & Technology Advisory';
const DESCRIPTION = 'SCLADE helps startups and growing businesses design strategy, build technology, and scale with clarity. Business strategy, technology solutions, and growth advisory.';

const defaultMetadata: Metadata = {
  metadataBase: new URL('https://sclade.com'),
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['business advisory', 'technology consulting', 'startup advisory', 'business strategy', 'technology architecture', 'growth consulting', 'digital solutions', 'fundraising advisory', 'business operations', 'financial planning'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sclade.com',
    siteName: 'SCLADE',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'SCLADE - Business & Technology Advisory',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SCLADE | Business & Technology Advisory',
    description: 'SCLADE helps startups and growing businesses design strategy, build technology, and scale with clarity.',
    images: ['/images/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export function constructMetadata({
  title,
  description,
  image = '/images/og-image.png',
  ...rest
}: {
  title?: string;
  description?: string;
  image?: string;
  [key: string]: any;
} = {}): Metadata {
  return {
    ...defaultMetadata,
    title: title ? `${title} | SCLADE` : TITLE,
    description: description || DESCRIPTION,
    openGraph: {
      ...defaultMetadata.openGraph,
      title: title ? `${title} | SCLADE` : TITLE,
      description: description || DESCRIPTION,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title || 'SCLADE',
        },
      ],
    },
    twitter: {
      ...defaultMetadata.twitter,
      title: title ? `${title} | SCLADE` : TITLE,
      description: description || DESCRIPTION,
      images: [image],
    },
    ...rest,
  };
}
