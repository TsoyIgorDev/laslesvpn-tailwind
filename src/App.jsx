import Nav from "./components/Nav"
import About from "./sections/About"
import Hero from "./sections/Hero"
import Features from "./sections/Features"
import Pricing from "./sections/Pricing"
import Applications from "./sections/Applications"
import Testimonials from "./sections/Testimonials"
import Footer from "./sections/Footer"

const App = () => {
  return (
    <main>
      <Nav />
      <section className="section-padding">
        <Hero />
      </section>
      <section>
        <About />
      </section>
      <section className="section-padding">
        <Features />
      </section>
      <section className="section-padding bg-[#F6F6F6]">
        <Pricing />
      </section>
      <section className="section-padding">
        <Applications />
      </section>
      <section className="section-padding">
        <Testimonials />
      </section>
      <section className="section-padding bg-[#F6F6F6]">
        <Footer />
      </section>
    </main>
  )
}

export default App