'use client'

import LiveElections from '@/app/components/LiveElections'
import { LiveElectionsShimmer } from '@/app/components/shimmers/LiveElectionsShimmer'
import { useActiveElections } from '@/hooks/elections/useActiveElections'

export default function ElectionsPage() {
  const { elections } = useActiveElections()

  return (
    <div className="space-y-4">
      
      

      {!elections
        ? <LiveElectionsShimmer />
        : <LiveElections elections={elections} />
      }

    </div>
  )
}
