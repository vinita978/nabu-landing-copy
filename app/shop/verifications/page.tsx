import Verifications from '@/page-components/Verifications'

export const metadata = {
  title: 'Distributions - Coming Soon | Nabu',
  description: 'Our distribution services are launching soon. Stay tuned for exciting updates.',
}

// Force dynamic rendering for this page
export const dynamic = 'force-dynamic'

export default function DistributionsPage() {
  return <Verifications />
}

