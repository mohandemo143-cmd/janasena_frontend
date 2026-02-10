'use client'

import { UserPlus, Vote } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function DashboardActionCards() {
  const router = useRouter()

  return (
    <div className="grid grid-cols-2 gap-3">

      {/* Apply as Candidate */}
      <div
        onClick={() => router.push('/apply-candidate')}
        className="
          bg-white border rounded-xl
          p-5 cursor-pointer
          min-h-[300px]
          flex flex-col
          justify-between
          active:scale-[0.98] transition
        "
      >
        {/* Top section */}
        <div>
          <div className="w-12 h-12 rounded-full bg-red-100
                          flex items-center justify-center text-red-600 mb-4">
            <UserPlus size={20} />
          </div>

          <p className="text-base font-semibold text-gray-900">
            Apply as Candidate
          </p>

          <p className="text-sm text-gray-500 mt-2 leading-relaxed">
            రాబోయే ఎన్నికల్లో పోటీ చేయడానికి మీ అభ్యర్థిత్వాన్ని సమర్పించండి
          </p>
        </div>

        {/* Bottom hint (optional, future CTA area) */}
        <div className="text-xs text-gray-400">
          ట్యాప్ చేసి కొనసాగండి →
        </div>
      </div>

      {/* Elections */}
      <div
        onClick={() => router.push('/elections')}
        className="
          bg-white border rounded-xl
          p-5 cursor-pointer
          min-h-[300px]
          flex flex-col
          justify-between
          active:scale-[0.98] transition
        "
      >
        {/* Top section */}
        <div>
          <div className="w-12 h-12 rounded-full bg-red-100
                          flex items-center justify-center text-red-600 mb-4">
            <Vote size={20} />
          </div>

          <p className="text-base font-semibold text-gray-900">
            Elections
          </p>

          <p className="text-sm text-gray-500 mt-2 leading-relaxed">
            ఆక్టివ్‌గా ఉన్న ఎన్నికలను వీక్షించి, సురక్షితంగా మీ ఓటు హక్కును వినియోగించుకోండి.
          </p>
        </div>

        {/* Bottom hint */}
        <div className="text-xs text-gray-400">
          ట్యాప్ చేసి కొనసాగండి →
        </div>
      </div>

    </div>
  )
}
