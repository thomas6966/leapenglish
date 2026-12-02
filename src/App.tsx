import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Programs from './components/Programs'
import Comparison from './components/Comparison'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import EnrollModal from './components/EnrollModal'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Programs />
        <Comparison />
        <FAQ />
      </main>
      <Footer />
      <EnrollModal />
    </>
  )
}
