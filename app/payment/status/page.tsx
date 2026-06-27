import PaymentStatus from '@/page-components/PaymentStatus'

export const metadata = {
  title: 'Payment Status - Nabu',
  description: 'Check your payment status',
}

// Force dynamic rendering for this page
export const dynamic = 'force-dynamic'

export default function PaymentStatusPage() {
  return <PaymentStatus />
}
