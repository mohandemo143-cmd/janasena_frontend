import api from '../../lib/axios.Client';
import { API_ROUTES } from '@/app/constants/apiRoutes'

export async function fetchElectionCandidates(electionId) {
  const res = await api.get(
    API_ROUTES.elections.candidates(electionId)
  )

  return res.data
}
