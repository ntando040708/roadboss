export default function Footer() {
  return (
    <footer className="bg-black-light border-t border-gold/20 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-gold w-10 h-10 rounded-lg flex items-center justify-center">
              <span className="text-black font-bold text-xl">R</span>
            </div>
            <span className="text-white font-bold text-xl">Roadboss</span>
          </div>

          {/* Slogan */}
          <p className="text-gold font-medium text-center">
            Your Car. Our Business. Everyone Wins.
          </p>

          {/* Copyright */}
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Roadboss Fleet Management. All rights reserved.
          </p>
        </div>

        <div className="mt-8 pt-8 border-t border-gold/10 text-center">
          <p className="text-gray-600 text-sm">
            Licensed fleet management services in South Africa
          </p>
        </div>
      </div>
    </footer>
  )
}
