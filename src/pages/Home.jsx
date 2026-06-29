import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center text-center overflow-hidden">
        {/* Background image */}
        <img
          src="src\assets\Cover.jpeg"
          alt="Campus"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay gelap */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Konten teks */}
        <div className="relative z-10 text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Find Your Place on Campus
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Discover student clubs that match your interests, meet new people,
            and make the most of your campus life.
          </p>
          <Link
            to="/clubs"
            className="inline-block bg-white text-cyan-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-100 transition"
          >
            Explore Clubs
          </Link>
        </div>
      </section>

      {/* Welcome / Info Section */}
      <section className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold mb-3 text-white">Welcome to Campus Club Finder</h2>
        <p className="text-cyan-100">
          Campus Club Finder helps you browse all active student clubs,
          check out their events, and join the ones you like — all in one place.
        </p>
      </section>
    </div>
  )
}

export default Home