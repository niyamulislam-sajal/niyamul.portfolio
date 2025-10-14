"use client"

import { useEffect } from "react"
import { Header } from "./components/Header"
import { About } from "./components/About"
import { Skills } from "./components/Skills"
import { Portfolio } from "./components/Portfolio"
import { Achievements } from "./components/Achievements"
import { TrustedClients } from "./components/TrustedClients"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"
import { WaveSection } from "./components/WaveSection"
import { StickyBookingHeader } from "./components/StickyBookingHeader"

function App() {
  useEffect(() => {
    // Update page title
    document.title = "Niyamul Islam - Full Stack Developer & AI Voice Agent Expert"

    // Add smooth scrolling behavior
    document.documentElement.style.scrollBehavior = "smooth"

    // Enhanced scroll animations with Intersection Observer
    const observerOptions = {
      root: null,
      rootMargin: "-50px",
      threshold: 0.15,
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const animationType = entry.target.getAttribute("data-animation") || "animate-fade-in-up"
          entry.target.classList.add(animationType)
          entry.target.classList.remove("animate-on-scroll")
        }
      })
    }, observerOptions)

    // Observe all elements with animation classes
    const animatedElements = document.querySelectorAll(".animate-on-scroll")
    animatedElements.forEach((element) => observer.observe(element))

    // Parallax scroll effect
    const handleScroll = () => {
      const scrolled = window.pageYOffset
      const parallaxElements = document.querySelectorAll(".parallax")

      parallaxElements.forEach((element) => {
        const speed = element.getAttribute("data-speed") || 0.5
        const yPos = -(scrolled * speed)
        element.style.transform = `translateY(${yPos}px)`
      })
    }

    window.addEventListener("scroll", handleScroll)

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <div className="min-h-screen bg-slate-900">
      <StickyBookingHeader />

      <Header />

      <WaveSection className="text-slate-800 -mt-1" />

      <TrustedClients />

      <WaveSection className="text-slate-700 -mt-1" />

      <About />

      <WaveSection className="text-slate-800 -mt-1" />

      <Skills />

      <WaveSection className="text-slate-700 -mt-1" flip />

      <Portfolio />

      <WaveSection className="text-slate-800 -mt-1" />

      <Achievements />

      <WaveSection className="text-slate-700 -mt-1" flip />

      <Contact />

      <Footer />
    </div>
  )
}

export default App
