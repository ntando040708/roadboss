export default function ProblemSolution() {
  const painPoints = [
    { icon: '🔧', text: 'High maintenance costs' },
    { icon: '🚗', text: 'Unreliable drivers' },
    { icon: '⛽', text: 'Running costs piling up' },
    { icon: '⏰', text: 'Time-consuming management' },
  ]

  return (
    <section className="py-20 bg-black-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hook */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Dreaming of becoming an entrepreneur but{' '}
            <span className="text-gold">worried about the risks?</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Pain Points */}
          <div>
            <h3 className="text-2xl font-bold text-red-500 mb-6">The Struggle is Real</h3>
            <div className="space-y-4">
              {painPoints.map((point, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 bg-black/50 p-4 rounded-lg border border-red-500/20"
                >
                  <span className="text-2xl">{point.icon}</span>
                  <span className="text-gray-300">{point.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Solution */}
          <div className="bg-gradient-to-br from-gold/10 to-transparent p-8 rounded-2xl border border-gold/30">
            <h3 className="text-2xl font-bold text-gold mb-4">The Roadboss Solution</h3>
            <p className="text-gray-300 text-lg mb-6">
              We take care of more than <span className="text-gold font-bold">90% of the hassle</span>. 
              Your car is always in good hands.
            </p>
            <div className="flex items-center gap-4">
              <div className="bg-gold/20 p-3 rounded-full">
                <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <p className="text-white font-medium">Focus on earning, we handle the rest</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
