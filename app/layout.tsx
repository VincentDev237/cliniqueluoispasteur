import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import JsonLd from './json-ld'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Clinique Louis Pasteur Boko - Soins Médicaux Complets',
  description: 'Clinique médicale Louis Pasteur à Boko : Ophtalmologie, Dentisterie, Laboratoire, Échographie, Kinésithérapie. Équipe professionnelle, équipements modernes, accueil bienveillant.',
  keywords: [
    'clinique médicale Boko',
    'soins médicaux',
    'ophtalmologie',
    'dentiste',
    'laboratoire médical',
    'échographie',
    'kinésithérapie',
    'maternité',
    'rendez-vous médecin',
  ],
  generator: 'v0.app',
  metadataBase: new URL('https://www.clinique-louis-pasteur-de-boko.com/'),
  alternates: {
    canonical: 'https://www.clinique-louis-pasteur-de-boko.com/',
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://www.clinique-louis-pasteur-de-boko.com',
    siteName: 'Clinique Louis Pasteur',
    title: 'Clinique Louis Pasteur Boko - Soins Médicaux Complets',
    description: 'Clinique médicale Louis Pasteur à Boko : Ophtalmologie, Dentisterie, Laboratoire, Échographie, Kinésithérapie.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Clinique Louis Pasteur',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Clinique Louis Pasteur Boko',
    description: 'Soins médicaux professionnels et complets',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <head>
        <JsonLd />
      </head>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
