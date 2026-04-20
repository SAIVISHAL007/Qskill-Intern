const FEATURES = [
  {
    id: 'maang-faculty',
    icon: '🎓',
    title: 'MAANG Expert Faculty',
    description:
      'Learn directly from engineers at Meta, Apple, Amazon, Netflix, and Google. Real-world knowledge, battle-tested in top companies.',
    highlight: 'Top 1% instructors',
  },
  {
    id: 'iit-certified',
    icon: '🏛️',
    title: 'IIT-Backed Certifications',
    description:
      'Earn certificates co-created with premier IITs (IIT Guwahati, IIT Madras, IIT Mandi, IIT Patna) — trusted and recognized across India.',
    highlight: '6+ IIT partnerships',
  },
  {
    id: 'doubt-resolution',
    icon: '⚡',
    title: 'Fastest Doubt Resolution',
    description:
      'Get answers in under 30 minutes with our 1-on-1 doubt experts. No more getting stuck for hours on a single bug.',
    highlight: '<30 min response',
  },
  {
    id: 'job-guarantee',
    icon: '💼',
    title: 'Placement Support',
    description:
      'Dedicated career coaches, mock interviews, resume reviews, and access to 500+ hiring partners including top MNCs and startups.',
    highlight: '500+ hiring partners',
  },
  {
    id: 'salary-hike',
    icon: '📈',
    title: '2.2x Average Salary Hike',
    description:
      'Our alumni see an average salary increase of 2.2x within 12 months of completing a Coding Ninjas program. Results speak louder.',
    highlight: 'Proven ROI',
  },
  {
    id: 'community',
    icon: '🤝',
    title: '10X Community',
    description:
      "Join India's most active tech learning community — peer coding sessions, hackathons, referral networks, and student chapter events.",
    highlight: '1L+ active members',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-ninja-darker section-pad relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-ninja-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        {/* Section header */}
        <div className="text-center mb-14">
          <span className="inline-block text-ninja-orange font-semibold text-sm uppercase tracking-widest mb-3 bg-ninja-orange/10 border border-ninja-orange/20 px-4 py-1.5 rounded-full">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-black text-white mt-3 mb-4">
            The Coding Ninjas{' '}
            <span className="gradient-text">Difference</span>
          </h2>
          <p className="text-ninja-subtle text-lg max-w-2xl mx-auto">
            We don&apos;t just teach — we transform careers. Here&apos;s why 1 lakh+ students chose us.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature) => (
            <div
              key={feature.id}
              id={`feature-${feature.id}`}
              className="group card-glass p-7 flex flex-col gap-4 hover:border-ninja-orange/40 hover:-translate-y-1.5 transition-all duration-500"
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-ninja-orange/15 border border-ninja-orange/20 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 group-hover:bg-ninja-orange/25 transition-all duration-300 shadow-lg shadow-ninja-orange/10">
                {feature.icon}
              </div>

              {/* Title */}
              <div>
                <span className="inline-block text-xs font-bold text-ninja-orange bg-ninja-orange/10 px-2 py-0.5 rounded-full mb-2">
                  {feature.highlight}
                </span>
                <h3 className="text-white font-bold text-lg leading-snug group-hover:text-ninja-orange transition-colors duration-300">
                  {feature.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-ninja-muted text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Bottom banner */}
        <div className="mt-14 card-glass p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-white font-black text-2xl mb-2">
              Ready to transform your career?
            </h3>
            <p className="text-ninja-subtle">
              Join 1L+ learners who accelerated their tech careers with Coding Ninjas.
            </p>
          </div>
          <a
            href="#courses"
            id="whyus-cta-btn"
            className="flex-shrink-0 bg-gradient-to-r from-ninja-orange to-orange-400 text-white font-bold px-8 py-4 rounded-xl hover:scale-105 hover:shadow-xl hover:shadow-orange-500/30 transition-all duration-300 whitespace-nowrap"
          >
            Get Started for Free →
          </a>
        </div>
      </div>
    </section>
  )
}
