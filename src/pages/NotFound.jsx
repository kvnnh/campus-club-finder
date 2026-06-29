import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center">
      <h1 className="text-5xl font-bold text-cyan-600 mb-4">404</h1>
      <p className="text-gray-600 mb-6">
        Oops, the page you're looking for doesn't exist.
      </p>
      <Link
        to="/"
        className="inline-block bg-cyan-600 text-white px-6 py-3 rounded-md hover:bg-cyan-700 transition"
      >
        Back to Home
      </Link>
    </div>
  )
}

export default NotFound