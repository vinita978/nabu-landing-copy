import OrderSuccess from '@/page-components/OrderSuccess'

export const metadata = {
  title: 'Order Success - Nabu',
  description: 'Your order has been placed successfully',
}

// Force dynamic rendering for this page
export const dynamic = 'force-dynamic'

export default function OrderSuccessPage() {
  return <OrderSuccess />
}
