import Contact from '@/page-components/Contact'
import { Metadata } from 'next'

export const metadata: Metadata = {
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
  openGraph: {
    title: 'Contact Us | Get in Touch with Nabu Team',
    description: 'Contact Nabu for software solutions, technical support, and business inquiries. Reach our team at +91-9560012319 or care@nabu.co.in.',
    url: 'https://nabu.co.in/contact',
    siteName: 'Nabu',
    images: [
      {
        url: '/images/contact-hero.png',
        width: 1200,
        height: 630,
        alt: 'Contact Nabu Team',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us | Get in Touch with Nabu Team',
    description: 'Contact Nabu for software solutions, technical support, and business inquiries.',
    images: ['/images/contact-hero.png'],
  },
  alternates: {
    canonical: 'https://nabu.co.in/contact',
  },
}

export default function ContactPage() {
  return <Contact />
}
