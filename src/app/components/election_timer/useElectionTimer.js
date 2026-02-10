import { useEffect, useState } from 'react'

export function useElectionTimer(start, end) {
  const [label, setLabel] = useState('')
  const [timeLeft, setTimeLeft] = useState('')
  const [phase, setPhase] = useState('')

  useEffect(() => {
    if (!start || !end) return

    const startTime = new Date(start).getTime()
    const endTime = new Date(end).getTime()

    const interval = setInterval(() => {
      const now = Date.now()
      const untilStart = startTime - now
      const untilEnd = endTime - now

      // 🔵 BEFORE START
      if (untilStart > 0) {
        setPhase('upcoming')
        setLabel('Starts in')
        setTimeLeft(formatTime(untilStart))
        return
      }

      // 🔴 ACTIVE (INCLUDING LAST 5 MINUTES)
      if (untilEnd > 0) {
        setPhase(untilEnd <= 5 * 60 * 1000 ? 'last5' : 'active')
        setLabel(
          untilEnd <= 5 * 60 * 1000
            ? 'Last 5 minutes'
            : 'Ends in'
        )
        setTimeLeft(
          untilEnd <= 5 * 60 * 1000
            ? formatClock(untilEnd)
            : formatTime(untilEnd)
        )
        return
      }

      // ⚫ COMPLETED (ONLY AFTER END TIME)
      setPhase('completed')
      setLabel('Election completed')
      setTimeLeft('')
      clearInterval(interval)

    }, 1000)

    return () => clearInterval(interval)
  }, [start, end])

  return { label, timeLeft, phase }
}

/* ================= helpers ================= */

function formatTime(ms) {
  const mins = Math.floor(ms / 60000)
  const hrs = Math.floor(mins / 60)

  if (hrs > 0) return `${hrs}h ${mins % 60}m`
  return `${mins}m`
}

function formatClock(ms) {
  const totalSeconds = Math.floor(ms / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}
