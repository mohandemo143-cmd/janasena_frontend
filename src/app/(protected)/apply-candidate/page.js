'use client'

import ApplyCandidateCard from '@/app/components/ApplyCandidateCard'
import { ApplyCandidateCardShimmer } from '@/app/components/shimmers/ApplyCandidateCardShimmer'

import { useProfile } from '@/hooks/profile/useProfile'
import { useActiveElections } from '@/hooks/elections/useActiveElections'

export default function ApplyCandidatePage() {
  const { profile } = useProfile()
  const { elections } = useActiveElections()

  return (
    <div className="space-y-4">
      
      

      {/* Apply Candidate Logic */}
      {!profile || !elections ? (
        <ApplyCandidateCardShimmer />
      ) : (
        <ApplyCandidateCard
          elections={elections}
          electionStatus={profile.election_status}
        />
      )}

    </div>
  )
}
