import { Link } from 'react-router-dom'

function ClubCard({ club, viewMode }) {
  if (viewMode === 'list') {
    return (
      <div className="flex flex-col sm:flex-row gap-4 bg-cyan-800 rounded-lg shadow p-4 text-white">
        <img
          src={club.image}
          alt={club.name}
          className="w-full sm:w-40 h-40 object-cover rounded-md"
        />
        <div className="flex flex-col justify-between flex-1">
          <div>
            <h3 className="text-lg font-bold">{club.name}</h3>
            <p className="text-cyan-100 text-sm mt-1">{club.shortDescription}</p>
          </div>
          <Link
            to={`/clubs/${club.id}`}
            className="mt-3 self-start bg-cyan-600 text-white text-sm px-4 py-2 rounded-md hover:bg-cyan-700 transition"
          >
            View Details
          </Link>
        </div>
      </div>
    )
  }

  // Grid view (default)
  return (
    <div className="bg-cyan-800 rounded-lg shadow overflow-hidden flex flex-col">
      <img src={club.image} alt={club.name} className="w-full h-40 object-cover" />
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-white">{club.name}</h3>
        <p className="text-cyan-100 text-sm mt-1 flex-1">{club.shortDescription}</p>
        <Link
          to={`/clubs/${club.id}`}
          className="mt-3 bg-cyan-600 text-white text-sm text-center px-4 py-2 rounded-md hover:bg-cyan-700 transition"
        >
          View Details
        </Link>
      </div>
    </div>
  )
}

export default ClubCard