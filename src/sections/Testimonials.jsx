const TESTIMONIALS = [
  {
    id: 'test-rohan',
    name: 'Rohan Sharma',
    role: 'Data Analyst @ Razorpay',
    avatar: 'RS',
    avatarBg: 'bg-sky-500',
    rating: 5,
    text: 'Coding Ninjas completely changed my career trajectory. The Data Analytics course was incredibly structured — from SQL to Python to dashboards with real business problems. Got placed at Razorpay with a 2.5x salary hike within 3 months of completing!',
    course: 'Professional Certification in Data Analytics with GenAI',
    salaryHike: '2.5x salary hike',
  },
  {
    id: 'test-priya',
    name: 'Priya Menon',
    role: 'AI Engineer @ Infosys',
    avatar: 'PM',
    avatarBg: 'bg-violet-500',
    rating: 5,
    text: 'The GenAI program is unlike any other online course. The IBM certification, project-based learning, and the doubt resolution team (seriously, <30 min responses!) made it so effective. Worth every rupee!',
    course: 'Advanced Certification in GenAI & Multi-Agent Systems',
    salaryHike: '3x salary hike',
  },
  {
    id: 'test-aman',
    name: 'Aman Gupta',
    role: 'Full Stack Developer @ Swiggy',
    avatar: 'AG',
    avatarBg: 'bg-emerald-500',
    rating: 5,
    text: 'Went from a tier-3 college with no real projects to cracking Swiggy after the Job Bootcamp. The mentors are actual senior engineers who give brutally honest feedback. The mock interviews alone were game-changing.',
    course: 'Software Development with GenAI — Job Bootcamp',
    salaryHike: '₹18 LPA offer',
  },
  {
    id: 'test-sneha',
    name: 'Sneha Reddy',
    role: 'ML Engineer @ TCS iON',
    avatar: 'SR',
    avatarBg: 'bg-pink-500',
    rating: 5,
    text: "As a non-CS background student, I was worried. But CN's curriculum is so well designed — it starts from fundamentals and gradually builds into advanced ML. The IIT Madras affiliation gave my certificate real credibility in interviews.",
    course: 'Data Science with GenAI — Job Bootcamp',
    salaryHike: '2.2x salary hike',
  },
  {
    id: 'test-vikram',
    name: 'Vikram Nair',
    role: 'SDE-II @ Amazon',
    avatar: 'VN',
    avatarBg: 'bg-orange-500',
    rating: 5,
    text: 'The DSA course helped me crack Amazon after 2 failed attempts at FAANG. The problem-based approach, hints system, and video explanations are top-notch. Best DSA resource in India, period.',
    course: 'Advanced Certification in Data Structures & Algorithms',
    salaryHike: '₹32 LPA offer',
  },
  {
    id: 'test-kavya',
    name: 'Kavya Iyer',
    role: 'Product Manager @ Zepto',
    avatar: 'KI',
    avatarBg: 'bg-teal-500',
    rating: 5,
    text: "I'm a non-tech professional who took the GenAI for Non-Tech course and it was a revelation. I now understand AI tools well enough to lead my company's AI adoption strategy. CN made it accessible without dumbing it down.",
    course: 'Advanced Certification in GenAI for Non-Tech Professionals',
    salaryHike: 'Promoted to PM',
  },
]

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-ninja-muted'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-ninja-dark section-pad relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-ninja-orange/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-ninja-orange font-semibold text-sm uppercase tracking-widest mb-3 bg-ninja-orange/10 border border-ninja-orange/20 px-4 py-1.5 rounded-full">
            Success Stories
          </span>
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-black text-white mt-3 mb-4">
            Stories from{' '}
            <span className="gradient-text">People Like You</span>
          </h2>
          <p className="text-ninja-subtle text-lg max-w-2xl mx-auto">
            Real results from real students. 1 lakh+ career transformations and counting.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <article
              key={t.id}
              id={t.id}
              className="group card-glass p-6 flex flex-col gap-4 hover:border-ninja-orange/40 hover:-translate-y-1 transition-all duration-500"
            >
              {/* Quote icon */}
              <div className="text-ninja-orange/30 text-6xl font-serif leading-none -mb-2 select-none">
                "
              </div>

              {/* Review text */}
              <p className="text-ninja-subtle text-sm leading-relaxed flex-1 -mt-4">
                {t.text}
              </p>

              {/* Course pill */}
              <span className="inline-block text-xs text-ninja-orange bg-ninja-orange/10 border border-ninja-orange/20 px-3 py-1 rounded-full w-fit line-clamp-1">
                📚 {t.course}
              </span>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <div className="flex items-center gap-3">
                  {/* Avatar */}
                  <div
                    className={`w-10 h-10 rounded-full ${t.avatarBg} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                    <p className="text-ninja-muted text-xs">{t.role}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <StarRating rating={t.rating} />
                  <span className="text-xs font-bold text-green-400">{t.salaryHike}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#"
            id="read-all-stories-btn"
            className="inline-flex items-center gap-2 text-ninja-orange font-semibold hover:underline underline-offset-4 transition-all"
          >
            Read all success stories
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
