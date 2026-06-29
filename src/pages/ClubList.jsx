import { useState } from 'react'
import { clubs } from '../data/clubs'
import ClubCard from '../components/ClubCard'

function ClubList() {
  const [sortOrder, setSortOrder] = useState('asc') 
  const [viewMode, setViewMode] = useState('grid')

  const sortedClubs = [...clubs].sort((a, b) =>
    sortOrder === 'asc'
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name)
  )

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 text-white">Explore Clubs</h1>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border border-cyan-100 rounded-md px-3 py-2 text-sm text-white bg-cyan-800"
        >
          <option value="asc">Name A-Z</option>
          <option value="desc">Name Z-A</option>
        </select>

        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-4 py-2 rounded-md text-sm ${
              viewMode === 'grid' ? 'bg-cyan-600 text-white' : 'bg-gray-100 text-gray-700'
            }`}
          >
            Grid View
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`px-4 py-2 rounded-md text-sm ${
              viewMode === 'list' ? 'bg-cyan-600 text-white' : 'bg-gray-100 text-gray-700'
            }`}
          >
            List View
          </button>
        </div>
      </div>

      {/* Club Cards */}
      <div
        className={
          viewMode === 'grid'
            ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'
            : 'flex flex-col gap-4'
        }
      >
        {sortedClubs.map((club) => (
          <ClubCard key={club.id} club={club} viewMode={viewMode} />
        ))}
      </div>
    </div>
  )
}

export default ClubList