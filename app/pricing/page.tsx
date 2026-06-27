import Pricing from '@/page-components/Pricing'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pricing Plans & Packages | Nabu Software Solutions',
  description: 'Transparent and competitive pricing for all our software solutions. Choose the perfect plan for your business needs. No hidden fees, flexible payment options.',
  keywords: [
    'software pricing',
    'fintech pricing',
    'API pricing',
    'software packages',
    'business software cost',
    'enterprise pricing',
    'startup pricing',
    'transparent pricing',
    'flexible plans',
    'software subscription',
    'pay-as-you-go',
    'volume discounts'
  ],
  openGraph: {
    title: 'Pricing Plans & Packages | Nabu Software Solutions',
    description: 'Transparent and competitive pricing for all our software solutions. Choose the perfect plan for your business needs. No hidden fees, flexible payment options.',
    url: 'https://nabu.co.in/pricing',
    siteName: 'Nabu',
    images: [
      {
        url: '/images/pricing-hero.png',
        width: 1200,
        height: 630,
        alt: 'Nabu Software Solutions Pricing Plans',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pricing Plans & Packages | Nabu Software Solutions',
    description: 'Transparent and competitive pricing for all our software solutions. Choose the perfect plan for your business needs.',
    images: ['/images/pricing-hero.png'],
  },
  alternates: {
    canonical: 'https://nabu.co.in/pricing',
  },
}

export default function PricingPage() {
  return <Pricing />
}
