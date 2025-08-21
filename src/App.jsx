export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Navbar */}
      <nav className="bg-white shadow-md fixed w-full top-0 left-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">Your Name</h1>
          <ul className="flex space-x-6">
            <li><a href="#about" className="hover:text-indigo-600">About</a></li>
            <li><a href="#works" className="hover:text-indigo-600">Works</a></li>
            <li><a href="#contact" className="hover:text-indigo-600">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="pt-28 pb-16 text-center">
        <img
          src="/profile.png"
          alt="profile"
          className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-indigo-500 shadow-md"
        />
        <h2 className="text-3xl font-semibold">Your Name</h2>
        <p className="mt-2 text-lg text-gray-600 max-w-xl mx-auto">
          I turn ideas into seamless digital experiences.
        </p>
      </section>

      {/* Works Section */}
      <section id="works" className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-indigo-600 mb-12">Works</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Project Card */}
            <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-gray-800">
                Talent on Demand (Deloitte USI)
              </h3>
              <p className="mt-2 text-gray-600">Next.js · MongoDB · TypeScript · React · Azure</p>
            </div>

            <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-gray-800">
                Document Generator (Deloitte USI)
              </h3>
              <p className="mt-2 text-gray-600">
                ReactJS · Redux Toolkit · WebSocket · Node.js
              </p>
            </div>

            <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-gray-800">
                Employee Care Portal (HighRadius)
              </h3>
              <p className="mt-2 text-gray-600">React · MongoDB · Azure</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-6 mt-12 text-center">
        <p>© 2025 Your Name. All rights reserved.</p>
      </footer>
    </div>
  );
}
