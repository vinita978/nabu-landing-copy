import Shop from '@/page-components/Shop'

export const metadata = {
  title: 'E-Vouchers Shop - Nabu',
  description: 'Browse and purchase digital vouchers',
}

// Force dynamic rendering for this page
export const dynamic = 'force-dynamic'

export default function ShopPage() {
  return <Shop />
}
