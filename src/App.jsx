import Navbar from './components/Navbar'
import Hero from './components/Hero'
import VillaIntro from './components/VillaIntro'
import Airbnb from './components/Airbnb'
import Amenities from './components/Amenities'
import Gallery from './components/Gallery'
import Location from './components/Location'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <VillaIntro />
        <Airbnb />
        <Amenities />
        <Gallery />
        <Location />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
