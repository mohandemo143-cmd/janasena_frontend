import { MapPin } from 'lucide-react'

export default function ConstituencyInfoCard({ profile }) {
  if (!profile || !profile.constituency) return null

  const { constituency } = profile

  return (
    <div className="bg-white border rounded-2xl p-4 space-y-3">
      {/* HEADER */}
      <div className="flex items-center gap-2 text-gray-700 font-medium">
        <MapPin size={16} />
        <span className="text-sm">Your Constituency</span>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-2 gap-3">
        
        <InfoBox
          label="Parliament"
          value={constituency.assembly || '—'}
        />

        <InfoBox
          label="Assembly"
          value={constituency.assembly || '—'}
        />

        <InfoBox
          label="Mandal"
          value={constituency.mandal || '—'}
        />

        <InfoBox
          label="Village"
          value={constituency.wardName || constituency.ward || '—'}
        />
      </div>
    </div>
  )
}

/* ---------- Small reusable box ---------- */

function InfoBox({ label, value }) {
  return (
    <div className="bg-gray-100 rounded-xl p-3">
      <p className="text-xs text-gray-500">
        {label}
      </p>
      <p className="text-sm font-semibold text-gray-900 leading-snug">
        {value}
      </p>
    </div>
  )
}
