import VerificationCheckout from '@/page-components/VerificationCheckout'

export const metadata = {
  title: 'Checkout - Nabu',
  description: 'Complete your purchase',
}

// Force dynamic rendering for this page
export const dynamic = 'force-dynamic'

export default function CheckoutPage() {
  return <VerificationCheckout />
}   
