import api from '../../lib/axios.Client'

export async function applyNominationClient(formData) {
  const res = await api.post(
    '/nominations/apply',
    formData
    // ❗ Do NOT set Content-Type manually
  )

  return res.data
}
