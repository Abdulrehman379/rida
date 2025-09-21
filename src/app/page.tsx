"use client"
import React from "react"

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-green-50 via-teal-50 to-orange-50 font-sans text-gray-800">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-600 via-teal-600 to-orange-600 shadow-md fixed top-0 w-full z-10">
        <nav className="flex justify-between items-center max-w-6xl mx-auto p-4 text-white">
          <h1 className="text-2xl font-bold">Next.js Guide</h1>
          <a href="#features" className="hover:text-yellow-300 font-medium">Features</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 text-center px-6">
        <h2 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-green-600 via-teal-600 to-orange-600 bg-clip-text text-transparent">
          Learn Next.js Easily
        </h2>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-8 leading-relaxed">
          Next.js ek React framework hai jo modern websites aur web apps banane ke liye
          best choice hai. Ye SEO-friendly, fast aur developer-friendly tools deta hai
          jisse aap easily scalable projects build kar sakte ho.
        </p>
        <img
          src="/abdul.jpg"
          alt="Next.js Hero"
          className="mx-auto rounded-3xl shadow-2xl w-72 h-100 max-w-2xl border-4 border-green-400"
        />
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-12 bg-gradient-to-r from-green-600 to-orange-600 bg-clip-text text-transparent">
          Next.js Features
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-2xl shadow-md border-t-4 border-green-500 hover:shadow-xl hover:scale-105 transition transform">
            <h4 className="text-xl font-semibold mb-3">⚡ Performance</h4>
            <p className="text-gray-600">
              Server-side rendering aur static site generation se blazing fast websites banti hain.
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-md border-t-4 border-teal-500 hover:shadow-xl hover:scale-105 transition transform">
            <h4 className="text-xl font-semibold mb-3">📱 Responsive</h4>
            <p className="text-gray-600">
              Mobile-first aur responsive layouts banane mein Next.js aur Tailwind perfect combo hai.
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-md border-t-4 border-orange-500 hover:shadow-xl hover:scale-105 transition transform">
            <h4 className="text-xl font-semibold mb-3">🔗 API Routes</h4>
            <p className="text-gray-600">
              Aap same project ke andar backend APIs create kar sakte ho — no extra server needed.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-green-600 via-teal-600 to-orange-600 text-white text-center text-sm py-6">
        © {new Date().getFullYear()} Next.js Guide. Built with ❤️ using Next.js + Tailwind.
      </footer>
    </div>
  )
}

export default HomePage
