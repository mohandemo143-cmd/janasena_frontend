'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Check } from 'lucide-react'

import { useElectionCandidates } from '@/hooks/elections/useElectionCandidates'
import { castVote } from '../../../../lib/casteVote/casteVote.client'
import ElectionInfoCard from '@/app/components/election_timer/ElectionInfoCard'

export default function CastVotePage() {
  const params = useParams()

  // must match folder name [election_id]
  const electionId = Number(params.election_id)

  const {
    election,
    candidates,
    loading,
    error,
  } = useElectionCandidates(electionId)

  const [selectedId, setSelectedId] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  if (loading) {
    return <div className="p-4 text-sm">Loading election…</div>
  }

  if (error) {
    return (
      <div className="p-4 text-sm text-red-600">
        Failed to load candidates
      </div>
    )
  }

  const selectedCandidate = candidates.find(
    c => c.id === selectedId
  )

  async function handleSubmit() {
    if (!selectedId || submitting) return

    try {
      setSubmitting(true)

      await castVote({
        election_id: electionId,
        candidate_id: selectedId,
      })

      setSuccess(true)
    } catch (err) {
      console.error(err)
      alert(err?.response?.data?.message || 'Vote failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-md mx-auto p-4 space-y-5">

      {/* Election Header with Timer */}
      {election && <ElectionInfoCard election={election} />}

      {/* Section Title */}
      <p className="font-medium text-gray-800">
        Select a Candidate
      </p>

      {/* Candidates List */}
      <div className="space-y-3">
        {candidates.map(candidate => {
          const isSelected = candidate.id === selectedId

          return (
            <div
              key={candidate.id}
              onClick={() => setSelectedId(candidate.id)}
              className={`
                relative cursor-pointer rounded-xl border p-4
                flex gap-3 transition
                ${
                  isSelected
                    ? 'border-red-600 bg-red-50'
                    : 'border-gray-200 bg-white'
                }
              `}
            >
              {/* Candidate Photo */}
              <img
                src={candidate.photo}
                alt={candidate.name}
                className="w-12 h-12 rounded-full object-cover shrink-0"
              />

              {/* Candidate Info */}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900">
                  {candidate.name}
                </p>

                <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                  Ward
                </span>

                <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                  {candidate.bio || 'No bio available'}
                </p>
              </div>

              {/* Selected Indicator */}
              {isSelected && (
                <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-red-600 flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Submit Vote Button */}
      <button
        disabled={!selectedId || submitting || success}
        onClick={handleSubmit}
        className={`
          w-full py-3 rounded-xl font-semibold text-white transition
          ${
            success
              ? 'bg-green-600'
              : selectedId
              ? 'bg-red-600 hover:bg-red-700'
              : 'bg-gray-300 cursor-not-allowed'
          }
        `}
      >
        {success
          ? `Vote Submitted for ${selectedCandidate.name}`
          : submitting
          ? 'Submitting…'
          : selectedCandidate
          ? `Submit Vote for ${selectedCandidate.name}`
          : 'Select a candidate to vote'}
      </button>
    </div>
  )
}
