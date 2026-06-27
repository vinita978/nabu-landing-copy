// 'use client'

// import Cart from '@/page-components/Cart'
// import CartPageWrapper from '@/components/CartPageWrapper'

// // Force dynamic rendering for this page
// export const dynamic = 'force-dynamic'

// export default function CartPage() {
//   return (
//     <CartPageWrapper>
//       <Cart />
//     </CartPageWrapper>
//   )
// }

'use client'

import { useEffect, useState } from 'react'
import Cart from "@/page-components/Cart"

// Force dynamic rendering for this page
export const dynamic = 'force-dynamic'

export default function CartPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-green mx-auto mb-4"></div>
          <p className="text-neutral-600">Loading cart...</p>
        </div>
      </div>
    )
  }

  return <Cart />
}