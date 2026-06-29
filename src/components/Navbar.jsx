import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()

  const linkClass = (path) =>
    `px-4 py-2 rounded-md transition ${
      location.pathname === path
        ? 'bg-cyan-600 text-white'
        : 'text-cyan-100 hover:bg-cyan-700'
    }`

  return (
    <nav className="bg-cyan-800 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="text-xl font-bold text-cyan-100">
          Campus Club Finder
        </Link>
        <div className="flex gap-2">
          <Link to="/" className={linkClass('/')}>Home</Link>
          <Link to="/clubs" className={linkClass('/clubs')}>Clubs</Link>
          <Link to="/about" className={linkClass('/about')}>About</Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar