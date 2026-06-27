import PaymentCheckout from '@/page-components/PaymentCheckout'

export const metadata = {
  title: 'Payment Checkout - Nabu',
  description: 'Complete your payment',
}

// Force dynamic rendering for this page
export const dynamic = 'force-dynamic'

export default function PaymentCheckoutPage() {
  return <PaymentCheckout />
}
