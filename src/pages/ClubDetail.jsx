import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { clubs } from '../data/clubs'

function ClubDetail() {
  const { clubId } = useParams()
  const club = clubs.find((c) => c.id === clubId)
  const [joined, setJoined] = useState(false)

  useEffect(() => {
    const joinedClubs = JSON.parse(localStorage.getItem('joinedClubs')) || []
    setJoined(joinedClubs.includes(clubId))
  }, [clubId])

  const handleJoin = () => {
    const joinedClubs = JSON.parse(localStorage.getItem('joinedClubs')) || []
    if (!joinedClubs.includes(clubId)) {
      const updated = [...joinedClubs, clubId]
      localStorage.setItem('joinedClubs', JSON.stringify(updated))
      setJoined(true)
    }
  }

  if (!club) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-2 text-white">Club not found</h1>
        <Link to="/clubs" className="text-cyan-600 hover:underline">
          Back to Clubs
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <img
        src={club.image}
        alt={club.name}
        className="w-full h-64 object-cover rounded-lg mb-6"
      />

      <h1 className="text-3xl font-bold mb-3 text-white">{club.name}</h1>
      <p className="text-cyan-100 mb-6">{club.description}</p>

      <h2 className="text-xl font-bold mb-3 text-white">Upcoming Events</h2>
      <ul className="space-y-2 mb-6">
        {club.events.map((event, index) => (
          <li
            key={index}
            className="bg-cyan-600 border border-cyan-100 rounded-md p-3 flex justify-between"
          >
            <span className='text-white'>{event.name}</span>
            <span className="text-cyan-100 text-sm">{event.date}</span>
          </li>
        ))}
      </ul>

      {joined ? (
        <button
          disabled
          className="bg-green-100 text-green-700 px-6 py-3 rounded-md font-medium cursor-not-allowed"
        >
          ✓ You have joined this club!
        </button>
      ) : (
        <button
          onClick={handleJoin}
          className="bg-cyan-600 text-white px-6 py-3 rounded-md font-medium hover:bg-cyan-700 transition"
        >
          Join Club
        </button>
      )}
    </div>
  )
}

export default ClubDetail