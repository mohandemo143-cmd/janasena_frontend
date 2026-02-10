import { MapPin } from 'lucide-react'

export default function ProfileCard({ profile }) {
  if (!profile) return null

  const initials = profile.name
    ?.split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="bg-white border rounded-xl p-4 flex gap-4 w-full overflow-hidden">
      
      {/* Avatar */}
      <div className="w-12 h-12 shrink-0 rounded-full bg-red-100 flex items-center justify-center text-red-700 font-semibold">
        {initials || 'U'}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h2 className="font-semibold text-gray-900 text-sm">
          {profile.name}
        </h2>

        <p className="mt-1 text-sm text-gray-500 flex items-start gap-1">
          <MapPin size={14} className="mt-0.5 shrink-0" />

          <span
            className="
              break-all
              whitespace-normal
              overflow-hidden
            "
          >
             {profile.constituency.ward},{profile.village},{profile.constituency.mandal},{profile.constituency.mandal}
          </span>
        </p>

        
      </div>

    </div>
  )
}
