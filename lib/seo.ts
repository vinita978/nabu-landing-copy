import { Metadata } from 'next'

export interface SEOConfig {
  title: string
  description: string
  keywords?: string[]
  image?: string
  url?: string
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  author?: string
  section?: string
  tags?: string[]
}

export function generateMetadata(config: SEOConfig): Metadata {
  const {
    title,
    description,
    keywords = [],
    image = '/logo/Dark_BG.png',
    url,
    type = 'website',
    publishedTime,
    modifiedTime,
    author = 'Nabu Team',
    section,
    tags = []
  } = config

  const metadata: Metadata = {
    title: `${title} | Nabu`,
    description,
    keywords: [
      ...keywords,
      'Nabu',
      'software solutions',
      'fintech',
      'digital transformation',
      'business automation'
    ],
    authors: [{ name: author }],
    openGraph: {
      title: `${title} | Nabu`,
      description,
      url: url ? `https://nabu.co.in${url}` : 'https://nabu.co.in',
      siteName: 'Nabu',
      images: [
        {
          url: `https://nabu.co.in${image}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: 'en_US',
      type,
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
      ...(section && { section }),
      ...(tags.length > 0 && { tags }),
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Nabu`,
      description,
      images: [`https://nabu.co.in${image}`],
      creator: '@nabu_co_in',
    },
    alternates: {
      canonical: url ? `https://nabu.co.in${url}` : 'https://nabu.co.in',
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
  }

  return metadata
}

// Predefined SEO configurations for common pages
export const seoConfigs = {
  home: {
    title: 'Smart Software Solutions for Digital Businesses',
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
    url: '/',
    image: '/logo/Dark_BG.png'
  },
  contact: {
    title: 'Contact Us | Get in Touch with Nabu Team',
    description: 'Contact Nabu for software solutions, technical support, and business inquiries. Reach our team at +91-9560012319 or care@nabu.co.in. Located in Faridabad, Haryana.',
    keywords: [
      'contact nabu',
      'software support',
      'technical support',
      'business inquiry',
      'customer service',
      'software consultation',
      'API support',
      'fintech support',
      'Nabu contact',
      'customer care',
      'sales inquiry',
      'support team'
    ],
    url: '/contact',
    image: '/images/contact-hero.png'
  }
}

// Service-specific SEO configurations
export const serviceSeoConfigs = {
  verificationSuite: {
    title: 'Verification Suite | Identity & Document Verification Software',
    description: 'Advanced identity and document verification software with AI-powered fraud detection. Secure, fast, and reliable verification solutions for businesses.',
    keywords: [
      'identity verification',
      'document verification',
      'KYC software',
      'fraud detection',
      'AI verification',
      'compliance software',
      'identity validation',
      'document scanning',
      'biometric verification',
      'AML compliance'
    ],
    url: '/services/verification-suite',
    image: '/images/verification-suite.png'
  },
  
  eVouchers: {
    title: 'E-Vouchers Platform | Digital Gift Cards & Voucher Management',
    description: 'Complete e-voucher platform for digital gift cards, promotional vouchers, and loyalty programs. Secure, scalable, and easy to integrate.',
    keywords: [
      'e-vouchers',
      'digital gift cards',
      'voucher management',
      'gift card platform',
      'promotional vouchers',
      'loyalty programs',
      'digital rewards',
      'voucher API',
      'gift card software',
      'promotional campaigns'
    ],
    url: '/services/e-vouchers',
    image: '/images/e-vouchers.png'
  },
  
  billingEngine: {
    title: 'Smart Billing Engine | Automated Billing & Invoicing Software',
    description: 'Intelligent billing and invoicing software with automated calculations, tax management, and payment processing. Streamline your billing operations.',
    keywords: [
      'billing software',
      'invoicing software',
      'automated billing',
      'tax management',
      'payment processing',
      'billing automation',
      'invoice generation',
      'recurring billing',
      'billing API',
      'financial software'
    ],
    url: '/services/smart-billing-engine',
    image: '/images/billing-engine.png'
  }
}
