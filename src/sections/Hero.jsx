import Button from '../components/Button'

const STATS = [
  { value: '1L+', label: 'Students Upskilled' },
  { value: '8+', label: 'Years of Excellence' },
  { value: '2.2x', label: 'Average Salary Hike' },
  { value: '500+', label: 'Hiring Partners' },
]

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-ninja-darker"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-ninja-orange/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-[400px] h-[400px] bg-orange-600/8 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-yellow-500/5 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 w-full pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left column - Text */}
          <div className="flex flex-col gap-6 animate-slide-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-ninja-orange/15 border border-ninja-orange/30 text-ninja-orange font-semibold text-sm px-4 py-2 rounded-full w-fit">
              <span className="w-2 h-2 bg-ninja-orange rounded-full animate-pulse" />
              India's #1 Tech Upskilling Platform
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl xl:text-6xl font-black text-white leading-tight tracking-tight">
              Get the Career
              <br />
              You Deserve,{' '}
              <span className="gradient-text">Faster</span>
            </h1>

            {/* Subheading */}
            <p className="text-ninja-subtle text-lg md:text-xl leading-relaxed max-w-xl">
              8 years of delivering outcome-focused upskilling courses in a structured,
              practice-based format by{' '}
              <span className="text-white font-semibold">MAANG faculty</span>, with the fastest
              1-on-1 doubt resolution.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button id="hero-enroll-btn" variant="primary" size="lg" href="#courses">
                🚀 Explore Courses
              </Button>
              <Button id="hero-tour-btn" variant="outline" size="lg" href="#why-us">
                Why Coding Ninjas?
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-3 pt-2">
              <div className="flex -space-x-2">
                {['bg-orange-400', 'bg-sky-400', 'bg-emerald-400', 'bg-violet-400'].map((color, i) => (
                  <div
                    key={i}
                    className={`w-8 h-8 rounded-full ${color} border-2 border-ninja-darker flex items-center justify-center text-white font-bold text-xs`}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <p className="text-ninja-subtle text-sm">
                <span className="text-white font-semibold">10,000+</span> students enrolled this month
              </p>
            </div>
          </div>

          {/* Right column - Visual */}
          <div className="relative flex items-center justify-center lg:justify-end animate-fade-in">
            {/* Main card */}
            <div className="relative w-full max-w-md">
              {/* Hero graphic card */}
              <div className="card-glass p-6 shadow-2xl shadow-black/40">
                {/* Code editor mockup */}
                <div className="bg-[#0d1117] rounded-xl overflow-hidden border border-white/10 mb-5">
                  {/* Title bar */}
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
                    <span className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500" />
                    <span className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="ml-3 text-ninja-muted text-xs font-mono">solution.py</span>
                  </div>
                  {/* Code */}
                  <div className="p-4 font-mono text-sm leading-relaxed">
                    <div className="text-purple-400">
                      <span className="text-blue-400">def</span>{' '}
                      <span className="text-yellow-300">maxProfit</span>
                      <span className="text-white">(prices):</span>
                    </div>
                    <div className="text-ninja-muted pl-4">
                      <span className="text-blue-400">min_price</span>{' '}
                      <span className="text-white">= float(</span>
                      <span className="text-orange-300">'inf'</span>
                      <span className="text-white">)</span>
                    </div>
                    <div className="text-ninja-muted pl-4">
                      <span className="text-blue-400">max_profit</span>{' '}
                      <span className="text-white">= 0</span>
                    </div>
                    <div className="text-ninja-muted pl-4 mt-1">
                      <span className="text-purple-400">for</span>{' '}
                      <span className="text-white">price</span>{' '}
                      <span className="text-purple-400">in</span>{' '}
                      <span className="text-blue-300">prices</span>
                      <span className="text-white">:</span>
                    </div>
                    <div className="pl-8 text-white">
                      <span className="text-green-400"># track min & max profit</span>
                    </div>
                    <div className="pl-8 text-ninja-orange">
                      <span className="text-white">min_price = </span>
                      <span className="text-yellow-300">min</span>
                      <span className="text-white">(min_price, price)</span>
                    </div>
                    <div className="pl-8 text-white mt-0.5">
                      <span className="text-blue-400">max_profit</span> = <span className="text-yellow-300">max</span>(max_profit, price - min_price)
                    </div>
                    <div className="text-purple-400 mt-1">
                      <span className="text-blue-400">return</span>{' '}
                      <span className="text-white">max_profit</span>
                    </div>
                    {/* Cursor */}
                    <span className="inline-block w-2 h-4 bg-ninja-orange mt-1 animate-pulse" />
                  </div>
                </div>

                {/* Result badge */}
                <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/30 rounded-xl px-4 py-3">
                  <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-green-400 font-semibold text-sm">All test cases passed!</p>
                    <p className="text-ninja-muted text-xs">Runtime: 52ms · Memory: 17.2 MB</p>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-5 -left-5 card-glass px-4 py-2.5 shadow-xl flex items-center gap-2 animate-pulse-slow">
                <span className="text-2xl">🎓</span>
                <div>
                  <p className="text-white text-xs font-bold">IIT Certified</p>
                  <p className="text-ninja-muted text-[10px]">by MAANG faculty</p>
                </div>
              </div>

              <div className="absolute -bottom-5 -right-5 card-glass px-4 py-2.5 shadow-xl flex items-center gap-2">
                <span className="text-2xl">🔥</span>
                <div>
                  <p className="text-ninja-orange text-xs font-bold">1L+ Students</p>
                  <p className="text-ninja-muted text-[10px]">upskilled in 2024</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="card-glass p-5 flex flex-col items-center text-center gap-1 hover:border-ninja-orange/40 transition-colors duration-300"
            >
              <span className="text-3xl font-black gradient-text">{stat.value}</span>
              <span className="text-ninja-muted text-sm">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
