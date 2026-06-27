import Layout from '@/components/Layout'
import Index from '@/page-components/Index'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Nabu Technologies - Smart Software Solutions for Digital Businesses',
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
    'startup solutions',
    'digital business tools',
    'scalable software platforms'
  ],
  openGraph: {
    title: 'Nabu Technologies - Smart Software Solutions for Digital Businesses',
    description: 'Nabu provides smart technological solutions that boost efficiency, drive innovation, and give you a competitive edge. From tools to transform operations to scalable platforms, we shape digital businesses.',
    url: 'https://nabu.co.in',
    siteName: 'Nabu',
    images: [
      {
        url: '/logo/Dark_BG.png',
        width: 1200,
        height: 630,
        alt: 'Nabu Technologies - Smart Software Solutions for Digital Businesses',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nabu Technologies - Smart Software Solutions for Digital Businesses',
    description: 'Nabu provides smart technological solutions that boost efficiency, drive innovation, and give you a competitive edge.',
    images: ['/logo/Dark_BG.png'],
  },
  alternates: {
    canonical: 'https://nabu.co.in',
  },
}

export default function HomePage() {
  return (
    <Layout>
      <Index />
    </Layout>
  )
}
