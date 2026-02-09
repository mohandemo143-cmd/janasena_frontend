'use client'
import { useProfile } from '@/hooks/profile/useProfile';
import ConstituencyInfoCard from '../../components/ConstituencyInfoCard'
import ProfileActionsList from '../../components/ProfileActionsList'
import ProfileCard from '../../components/ProfileCard'
import { ProfileCardShimmer } from '@/app/components/shimmers/ProfileCardShimmer';
import { ConstituencyInfoCardShimmer } from '@/app/components/shimmers/ConstituencyInfoCardShimmer';
export default function ProfilePage() {
  const {profile}= useProfile();
  return (
    <div className="space-y-6 p-4 sm:p-6">  
      {!profile
              ? (<ProfileCardShimmer />)
              : (<ProfileCard profile={profile} />)}
      {
        !profile
        ?<ConstituencyInfoCardShimmer />:<ConstituencyInfoCard profile={profile} />
      }
      <ProfileActionsList />
    </div>
  )
}




