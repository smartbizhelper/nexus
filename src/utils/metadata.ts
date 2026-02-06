import { Metadata } from 'next';

const TITLE = 'Nexus Tech | Software Services & Digital Solutions';
const DESCRIPTION = 'Nexus Tech delivers custom software, AI/ML, cloud solutions, and UX design for enterprises. 150+ clients, 3000+ projects.';

const defaultMetadata: Metadata = {
  metadataBase: new URL('https://nexustech.com'),
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['software development', 'custom software', 'AI solutions', 'digital transformation', 'cloud services'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nexustech.com',
    siteName: 'Nexus Tech',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Nexus Tech - Software Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nexus Tech | Software Services & Digital Solutions',
    description: 'Nexus Tech delivers custom software, AI/ML, cloud solutions, and UX design for enterprises.',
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
    title: title ? `${title} | Nexus Tech` : TITLE,
    description: description || DESCRIPTION,
    openGraph: {
      ...defaultMetadata.openGraph,
      title: title ? `${title} | Nexus Tech` : TITLE,
      description: description || DESCRIPTION,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title || 'Nexus Tech',
        },
      ],
    },
    twitter: {
      ...defaultMetadata.twitter,
      title: title ? `${title} | Nexus Tech` : TITLE,
      description: description || DESCRIPTION,
      images: [image],
    },
    ...rest,
  };
}
