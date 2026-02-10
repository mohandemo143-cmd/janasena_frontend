'use client'

import { Trophy } from 'lucide-react'

export default function WinnersTickerCard({ winners = [] }) {
  if (!winners.length) return null

  return (
    <div className="bg-white border rounded-xl p-3">
      
      {/* Header */}
      <div className="flex items-center gap-2 mb-2 text-sm font-semibold text-gray-900">
        <Trophy size={16} className="text-yellow-500" />
        Recent Winners
      </div>

      {/* Winners List (auto height) */}
      <div className="space-y-2">
        {winners.map((winner, index) => (
          <div
            key={index}
            className="text-xs text-gray-700 flex justify-between"
          >
            <span className="font-medium">{winner.name}</span>
            <span className="text-gray-500">
              {winner.constituency}
            </span>
          </div>
        ))}
      </div>

    </div>
  )
}
