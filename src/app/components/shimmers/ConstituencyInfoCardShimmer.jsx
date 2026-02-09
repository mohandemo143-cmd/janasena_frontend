export function ConstituencyInfoCardShimmer() {
  return (
    <div className="bg-white border rounded-2xl p-4 sm:p-6 space-y-4 animate-pulse">
      {/* HEADER SHIMMER */}
      <div className="flex items-center gap-2">
        <div className="h-5 w-5 bg-gray-300 rounded-full" />
        <div className="h-4 w-40 bg-gray-300 rounded" />
      </div>

      {/* GRID SHIMMER */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <InfoBoxShimmer />
        <InfoBoxShimmer />
        <InfoBoxShimmer />
        <InfoBoxShimmer />
      </div>
    </div>
  )
}

/* ---------- Small reusable shimmer box ---------- */

function InfoBoxShimmer() {
  return (
    <div className="bg-gray-100 rounded-xl p-4 space-y-2">
      <div className="h-3 w-20 bg-gray-300 rounded" />
      <div className="h-5 w-32 bg-gray-300 rounded" />
    </div>
  )
}
