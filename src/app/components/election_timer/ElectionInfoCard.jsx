'use client'

import { Clock } from 'lucide-react'
import { useElectionTimer } from './useElectionTimer'

export default function ElectionInfoCard({ election }) {
  const { label, timeLeft, phase } = useElectionTimer(
    election.election_start,
    election.election_end
  )

  return (
    <div className="bg-white border rounded-xl p-4 space-y-3">

      <h2 className="text-base font-semibold text-gray-900">
        {election.title}
      </h2>

      <div className="flex gap-2">
        <span className="text-xs px-3 py-1 rounded-full bg-gray-100">
          {election.level}
        </span>

        <span className="text-xs px-3 py-1 rounded-full bg-gray-200">
          {election.status.toUpperCase()}
        </span>
      </div>

      <p className="text-sm text-gray-500">
        {formatDate(election.election_start)} →{' '}
        {formatDate(election.election_end)}
      </p>

      {/* TIMER */}
     

    </div>
  )
}

function formatDate(date) {
  return new Date(date).toLocaleString('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
