import api from '../../lib/axios.Client'

export async function castVote(payload) {
  const res = await api.post('/votes/cast', payload)
  return res.data
}
