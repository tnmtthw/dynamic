import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f8f6f3] text-black">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center space-x-8">
          <a href="#" className="text-sm font-medium hover:opacity-70 transition-opacity">Home</a>
          <a href="#" className="text-sm font-medium hover:opacity-70 transition-opacity">About</a>
          <a href="#" className="text-sm font-medium hover:opacity-70 transition-opacity">Portfolio +</a>
        </div>
        
        <div className="text-2xl font-bold tracking-wider">DYNAMIC</div>
        
        <div className="flex items-center space-x-8">
          <a href="#" className="text-sm font-medium hover:opacity-70 transition-opacity">Blog</a>
          <a href="#" className="text-sm font-medium hover:opacity-70 transition-opacity">Info +</a>
          <a href="#" className="text-sm font-medium hover:opacity-70 transition-opacity">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-20 px-8">
        <p className="text-sm uppercase tracking-wider mb-4">EVENT PHOTOGRAPHY & VIDEOGRAPHY</p>
        <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
          Capturing Life's<br />
          Precious Moments
        </h1>
        <a href="#" className="text-sm uppercase tracking-wider underline hover:opacity-70 transition-opacity">
          GET IN TOUCH
        </a>
      </section>

      {/* Portfolio Grid */}
      <section className="px-8 py-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Wedding Photography */}
          <div className="group cursor-pointer">
            <div className="aspect-[4/3] bg-gray-200 mb-4 overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-pink-100 to-rose-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-pink-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl">💒</span>
                  </div>
                  <p className="text-sm text-gray-600">Wedding Photography</p>
                </div>
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-1">Elegant Wedding Moments</h3>
            <p className="text-sm text-gray-600 uppercase tracking-wider">WEDDING PHOTOGRAPHY</p>
          </div>

          {/* Birthday Photography */}
          <div className="group cursor-pointer">
            <div className="aspect-[4/3] bg-gray-200 mb-4 overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-yellow-100 to-orange-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-yellow-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl">🎂</span>
                  </div>
                  <p className="text-sm text-gray-600">Birthday Celebrations</p>
                </div>
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-1">Joyful Birthday Celebrations</h3>
            <p className="text-sm text-gray-600 uppercase tracking-wider">BIRTHDAY PHOTOGRAPHY</p>
          </div>

          {/* Debut Photography */}
          <div className="group cursor-pointer">
            <div className="aspect-[4/3] bg-gray-200 mb-4 overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-purple-100 to-pink-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl">👑</span>
                  </div>
                  <p className="text-sm text-gray-600">Debut Celebrations</p>
                </div>
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-1">Magical Debut Celebrations</h3>
            <p className="text-sm text-gray-600 uppercase tracking-wider">DEBUT PHOTOGRAPHY</p>
          </div>

          {/* Christening Photography */}
          <div className="group cursor-pointer">
            <div className="aspect-[4/3] bg-gray-200 mb-4 overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-blue-100 to-cyan-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl">⛪</span>
                  </div>
                  <p className="text-sm text-gray-600">Christening Ceremonies</p>
                </div>
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-1">Sacred Christening Moments</h3>
            <p className="text-sm text-gray-600 uppercase tracking-wider">CHRISTENING PHOTOGRAPHY</p>
          </div>

          {/* Event Videography */}
          <div className="group cursor-pointer">
            <div className="aspect-[4/3] bg-gray-200 mb-4 overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-green-100 to-teal-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl">🎥</span>
                  </div>
                  <p className="text-sm text-gray-600">Event Videography</p>
                </div>
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-1">Cinematic Event Videos</h3>
            <p className="text-sm text-gray-600 uppercase tracking-wider">EVENT VIDEOGRAPHY</p>
          </div>

          {/* Family Events */}
          <div className="group cursor-pointer">
            <div className="aspect-[4/3] bg-gray-200 mb-4 overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-indigo-100 to-purple-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-indigo-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl">👨‍👩‍👧‍👦</span>
                  </div>
                  <p className="text-sm text-gray-600">Family Events</p>
                </div>
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-1">Precious Family Moments</h3>
            <p className="text-sm text-gray-600 uppercase tracking-wider">FAMILY PHOTOGRAPHY</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="px-8 py-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="bg-[#f0ede8] p-12">
            <p className="text-sm uppercase tracking-wider mb-4">CAPTURING MEMORIES SINCE 2020</p>
            <h2 className="text-4xl font-bold mb-6">Welcome to Dynamic Photo & Video</h2>
            <p className="text-lg leading-relaxed mb-6">
              I'm the founder of Dynamic Photo & Video, a passionate photographer and videographer who specializes in capturing life's most precious moments. My focus is on creating beautiful, timeless memories for weddings, birthdays, debuts, christenings, and all your special events.
            </p>
            <p className="text-lg leading-relaxed">
              With a love for storytelling and attention to detail, I bring a professional yet personal touch to every event, ensuring your memories are preserved in the most beautiful way possible.
            </p>
          </div>
          
          <div className="relative">
            <div className="w-80 h-80 bg-gray-300 rounded-full mx-auto flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-4xl">📸</span>
                </div>
                <p className="text-sm text-gray-600">Professional Photographer</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2a2a2a] text-white py-12 px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">DYNAMIC</h3>
          <p className="text-sm mb-6">Professional Photography & Videography Services</p>
          <div className="flex justify-center space-x-8 text-sm">
            <a href="#" className="hover:opacity-70 transition-opacity">Contact</a>
            <a href="#" className="hover:opacity-70 transition-opacity">Portfolio</a>
            <a href="#" className="hover:opacity-70 transition-opacity">Services</a>
            <a href="#" className="hover:opacity-70 transition-opacity">About</a>
          </div>
          <p className="text-xs mt-8 text-gray-400">© 2024 Dynamic Photo & Video. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
