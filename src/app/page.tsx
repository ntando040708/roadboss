import Hero from '@/components/Hero'
import ProblemSolution from '@/components/ProblemSolution'
import Services from '@/components/Services'
import WhyChooseUs from '@/components/WhyChooseUs'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <ProblemSolution />
      <Services />
      <WhyChooseUs />
      <Contact />
      <Footer />
    </main>
  )
}
