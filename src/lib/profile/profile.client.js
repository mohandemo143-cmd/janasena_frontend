
import { API_ROUTES } from '@/app/constants/apiRoutes'
import api from '../../lib/axios.Client'
export async function fetchProfileData() {
  debugger
  const res = await api.get(API_ROUTES.profile.me)
  console.log(res,"------");
  return res.data
}
