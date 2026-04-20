import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Hero from '../sections/Hero'
import CoursesSection from '../sections/CoursesSection'
import WhyUs from '../sections/WhyUs'
import Testimonials from '../sections/Testimonials'

export default function Home() {
  return (
    <div className="min-h-screen bg-ninja-darker">
      <Navbar />
      <main>
        <Hero />
        <CoursesSection />
        <WhyUs />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}
