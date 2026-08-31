export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black-light to-black" />

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Turn Your Car Into an{' '}
              <span className="text-gold">Income-Generating Asset</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-xl mx-auto lg:mx-0">
              We manage. You earn. We deliver. Zero headaches, maximum benefits with no upfront costs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="https://wa.me/27837587262"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-center"
              >
                Partner With Us Today
              </a>
              <a href="#services" className="btn-secondary text-center">
                Learn More
              </a>
            </div>
          </div>

          {/* Visual - Car Image Placeholder */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-black-light to-black rounded-2xl p-8 border border-gold/20">
              <div className="aspect-[4/3] bg-gradient-to-br from-gray-900 to-black-light rounded-xl flex items-center justify-center overflow-hidden">
                <div className="text-center p-8">
                  <svg
                    className="w-32 h-32 mx-auto text-gold/60 mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M8 17h.01M16 17h.01M3 11l1.5-5A2 2 0 016.4 4.5h11.2a2 2 0 011.9 1.5L21 11M3 11v6a1 1 0 001 1h1a1 1 0 001-1v-1h12v1a1 1 0 001 1h1a1 1 0 001-1v-6M3 11h18"
                    />
                  </svg>
                  <p className="text-gold/80 font-medium">Your Vehicle Here</p>
                  <p className="text-gray-500 text-sm mt-2">Earning you passive income</p>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-gold text-black font-bold py-2 px-4 rounded-full text-sm shadow-lg">
                100% Managed
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}
