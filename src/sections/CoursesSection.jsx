import CourseCard from '../components/CourseCard'

const COURSES = [
  {
    id: 'da-genai-iit',
    title: 'Professional Certification in Data Analytics with GenAI',
    description:
      'Master data analytics with AI tools, SQL, Python & real-world projects. Certified by IIT Guwahati.',
    tag: 'Data Analytics',
    price: '₹59,999',
    badge: 'Bestseller',
  },
  {
    id: 'genai-advanced',
    title: 'Advanced Certification in GenAI & Multi-Agent Systems',
    description:
      'Build production-ready AI agents with LangChain, CrewAI & OpenAI. Backed by IBM Certification.',
    tag: 'Generative AI',
    price: '₹74,999',
    badge: 'New',
  },
  {
    id: 'swe-genai-bootcamp',
    title: 'Software Development with GenAI — Job Bootcamp',
    description:
      'From zero to job-ready: full-stack development with React, Node.js, and AI-powered dev tools.',
    tag: 'Web Development',
    price: '₹49,999',
  },
  {
    id: 'ds-genai-bootcamp',
    title: 'Data Science with GenAI — Job Bootcamp',
    description:
      'Hands-on data science with Python, ML pipelines, and generative AI. Placement assistance included.',
    tag: 'Data Science',
    price: '₹54,999',
    badge: 'Hot 🔥',
  },
  {
    id: 'dsa-iitm',
    title: 'Advanced Certification in Data Structures & Algorithms',
    description:
      'Crack FAANG interviews with in-depth DSA — Arrays, Graphs, DP, System Design. Certified by IIT Madras.',
    tag: 'DSA',
    price: '₹39,999',
  },
  {
    id: 'genai-nontech',
    title: 'Advanced Certification in GenAI for Non-Tech Professionals',
    description:
      'Leverage AI tools for business, marketing & strategy without a coding background. IIT Madras certified.',
    tag: 'Generative AI',
    price: '₹34,999',
    badge: 'Trending',
  },
]

export default function CoursesSection() {
  return (
    <section id="courses" className="bg-ninja-dark section-pad">
      {/* Section header */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-ninja-orange font-semibold text-sm uppercase tracking-widest mb-3 bg-ninja-orange/10 border border-ninja-orange/20 px-4 py-1.5 rounded-full">
            Our Courses
          </span>
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-black text-white mt-3 mb-4">
            Choose Your{' '}
            <span className="gradient-text">Learning Path</span>
          </h2>
          <p className="text-ninja-subtle text-lg max-w-2xl mx-auto">
            Structured, IIT-certified programs taught by MAANG experts — built to get you hired, not just educated.
          </p>
        </div>

        {/* Filter tabs */}
        <div id="course-tabs" className="flex flex-wrap justify-center gap-3 mb-10">
          {['All Courses', 'Data Analytics', 'Generative AI', 'Web Development', 'Data Science', 'DSA'].map(
            (tab) => (
              <button
                key={tab}
                id={`tab-${tab.replace(/\s+/g, '-').toLowerCase()}`}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  tab === 'All Courses'
                    ? 'bg-ninja-orange text-white shadow-md shadow-orange-500/30'
                    : 'bg-white/5 text-ninja-subtle border border-white/10 hover:border-ninja-orange/30 hover:text-white'
                }`}
              >
                {tab}
              </button>
            )
          )}
        </div>

        {/* Courses grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {COURSES.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>

        {/* View all CTA */}
        <div className="text-center mt-12">
          <a
            href="#"
            id="view-all-courses-btn"
            className="inline-flex items-center gap-2 text-ninja-orange font-semibold border border-ninja-orange/30 hover:border-ninja-orange hover:bg-ninja-orange/10 px-8 py-3 rounded-xl transition-all duration-300 hover:gap-3"
          >
            View All Courses
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
