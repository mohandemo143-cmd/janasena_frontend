import Image from 'next/image'
import ProfileCard from './ProfileCard'
import ConstituencyInfoCard from './ConstituencyInfoCard'
import DashboardActionCards from '@/actions/DashboardActionCards'
import WinnersTickerCard from './results/WinnersTickerCard'

import { useProfile } from '../../hooks/profile/useProfile'

export default function DashboardOverview() {
  const { profile } = useProfile()

  const winners = [
    { name: 'Ravi Kumar', constituency: 'Narsapuram' },
  ]

  return (
    <div className="space-y-3">

      {/* Profile */}
      {profile && <ProfileCard profile={profile} />}

      {/* Actions */}
      {profile && <DashboardActionCards />}

      {/* Winners ticker */}
      

      {/* Bottom Logo */}
      <div className="flex justify-center pt-6 pb-2">
        <Image
          src="/47329.jpg"
          alt="Party Logo"
          width={80}
          height={80}
          className="opacity-80"
        />
      </div>

    </div>
  )
}
