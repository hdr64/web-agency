import React from 'react'
import SmoothScroll from './components/SmoothScroll'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Work from './components/Work'
import Footer from './components/Footer'

export default function App() {
  return (
    <SmoothScroll>
      <Cursor />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Work />
      </main>
      <Footer />
    </SmoothScroll>
  )
}