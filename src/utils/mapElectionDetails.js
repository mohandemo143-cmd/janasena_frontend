export function mapElectionDetails(data, electionId) {
  return {
    id: Number(electionId),     // ✅ IMPORTANT
    title: data.title,
    status: data.status,
    level: data.election_level,
    election_start:data.voting_start,
    election_end:data.voting_end,
  }
}
