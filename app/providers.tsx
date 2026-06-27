'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { TooltipProvider } from '@/components/ui/tooltip'
import { CartProvider } from '@/contexts/CartContext'
import { AuthProvider } from '@/contexts/AuthContext'
import { useState } from 'react'
import { VerificationCartProvider } from '@/contexts/VerificationCartContext'

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CartProvider>
          <VerificationCartProvider>
            <TooltipProvider>
              {children}
            </TooltipProvider>
          </VerificationCartProvider>
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  )
}
