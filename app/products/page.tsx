import Products from '@/page-components/Products'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Software Products & Solutions | Nabu',
  description: 'Explore our comprehensive range of software products including verification suite, e-vouchers, billing engine, collection services, and more. Built for modern businesses.',
  keywords: [
    'software products',
    'verification suite',
    'e-vouchers',
    'billing software',
    'collection services',
    'booking software',
    'distribution software',
    'payout services',
    'fintech products',
    'business software',
    'enterprise solutions',
    'API products'
  ],
  openGraph: {
    title: 'Software Products & Solutions | Nabu',
    description: 'Explore our comprehensive range of software products including verification suite, e-vouchers, billing engine, collection services, and more. Built for modern businesses.',
    url: 'https://nabu.co.in/products',
    siteName: 'Nabu',
    images: [
      {
        url: '/images/products-hero.png',
        width: 1200,
        height: 630,
        alt: 'Nabu Software Products and Solutions',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Software Products & Solutions | Nabu',
    description: 'Explore our comprehensive range of software products including verification suite, e-vouchers, billing engine, collection services, and more.',
    images: ['/images/products-hero.png'],
  },
  alternates: {
    canonical: 'https://nabu.co.in/products',
  },
}

export default function ProductsPage() {
  return <Products />
}
