import Cart from '@/page-components/Cart'

export const metadata = {
  title: 'Shopping Cart - Nabu',
  description: 'Review your selected items',
}

// Force dynamic rendering for this page
export const dynamic = 'force-dynamic'

export default function CartPage() {
  return <Cart />
}
