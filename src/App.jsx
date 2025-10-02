import React, { useEffect } from 'react'
import LandingPage from './Pages/LandingPage'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import Header from './Components/Header'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)


function App() {

    useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      smooth: true,
      smoothTouch: false,
      direction: "vertical",
      gestureDirection: "vertical",
    });

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return (
    <main>
      <Header /> 
      <LandingPage />
    </main>
  )
}

export default App