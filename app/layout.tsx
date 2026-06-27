import './globals.css'
import { Inter } from 'next/font/google'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { ErrorProvider } from '@/components/error/ErrorProvider'
import { ErrorBoundary } from '@/components/error/ErrorBoundary'
import Providers from './providers'
const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: {
    default: 'Nabu Technologies - Smart Software Solutions for Digital Businesses',
    template: '%s | Nabu'
  },
  description: 'Nabu provides smart technological solutions that boost efficiency, drive innovation, and give you a competitive edge. From tools to transform operations to scalable platforms, we shape digital businesses.',
  keywords: [
    'fintech solutions',
    'software development',
    'digital transformation',
    'API development',
    'payment solutions',
    'verification services',
    'e-vouchers',
    'billing software',
    'collection services',
    'booking software',
    'business automation',
    'SLA-backed services',
    'enterprise software',
    'startup solutions'
  ],
  authors: [{ name: 'Nabu Team' }],
  creator: 'Nabu',
  publisher: 'Nabu',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://nabu.co.in'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nabu.co.in',
    siteName: 'Nabu',
    title: 'Nabu Technologies - Smart Software Solutions for Digital Businesses',
    description: 'Nabu provides smart technological solutions that boost efficiency, drive innovation, and give you a competitive edge. From tools to transform operations to scalable platforms, we shape digital businesses.',
    images: [
      {
        url: '/logo/nabu-logo.png',
        width: 1200,
        height: 630,
        alt: 'Nabu Technologies - Smart Software Solutions for Digital Businesses',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nabu Technologies - Smart Software Solutions for Digital Businesses',
    description: 'Nabu provides smart technological solutions that boost efficiency, drive innovation, and give you a competitive edge.',
    images: ['/logo/nabu-logo.png'],
    creator: '@nabu_co_in',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  manifest: '/manifest.json',
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Nabu",
    "url": "https://nabu.co.in",
    "logo": "https://nabu.co.in/logo/nabu-logo.png",
    "description": "Nabu provides smart technological solutions that boost efficiency, drive innovation, and give you a competitive edge. From tools to transform operations to scalable platforms, we shape digital businesses.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "240 & 241, 2nd Floor, SRS Tower",
      "addressLocality": "Sector-31, Faridabad",
      "addressRegion": "Haryana",
      "postalCode": "121003",
      "addressCountry": "IN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-9560012319",
      "contactType": "customer service",
      "email": "care@nabu.co.in"
    },
    "sameAs": [
      "https://twitter.com/nabu_co_in",
      "https://linkedin.com/company/nabu",
      "https://github.com/nabu"
    ],
    "foundingDate": "2020",
    "numberOfEmployees": "10-50",
    "industry": "Software Development",
    "services": [
      "Verification Suite",
      "E-Vouchers",
      "Disbursement Service",
      "Distribution Software",
      "Booking Software",
      "Smart Billing Engine",
      "Collection Service",
      "Software Development"
    ]
  }

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        <ErrorBoundary>
          <ErrorProvider>
            <Providers>
              {children}
            </Providers>
            <Toaster />
            <Sonner />
          </ErrorProvider>
        </ErrorBoundary>
      </body>
    </html>
  )
}
