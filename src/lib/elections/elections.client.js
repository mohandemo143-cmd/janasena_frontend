import api from '../../lib/axios.Client'
import { API_ROUTES } from '@/app/constants/apiRoutes'

export async function fetchActiveElections() {
  const res = await api.get(API_ROUTES.elections.activeForMe)
  return res.data
}
