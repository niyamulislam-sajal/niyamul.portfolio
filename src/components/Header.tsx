"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { ArrowRight, ExternalLink } from "lucide-react"

export const Header: React.FC = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  const rotatingTexts = [
    "Full-Stack Developer & Web Developer",
    "AI Agent Development (Voice & Chat)",
    "Lead Qualification Call AI Agent",
    "Appointment Booking AI Agent",
    "GoHighLevel CRM Setup, Automation & API Integration Expert",
    "Certified Sales Funnel & Web Development Expert",
    "E-commerce & WooCommerce Specialist",
    "Landing Page & Conversion Optimization Expert",
    "WordPress & Shopify Specialist",
    "React / Next.js Front-End Engineer",
    "API & Workflow Automation (Zapier, Make, Pabbly)",
    "Facebook & Google Ads Specialist",
    "SEO & Website Optimization Expert",
    "Best Marketing Strategist (Funnels, CRO, Email/SMS)",
    "High-Quality Delivery —Top Rated on Upwork",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false)
      setTimeout(() => {
        setCurrentTextIndex((prev) => (prev + 1) % rotatingTexts.length)
        setIsVisible(true)
      }, 300)
    }, 3000)

    return () => clearInterval(interval)
  }, [rotatingTexts.length])

  const scrollToPortfolio = () => {
    const portfolioSection =
      document.querySelector('[data-section="portfolio"]') ||
      document.querySelector("#portfolio") ||
      document.querySelector(".portfolio") ||
      document.querySelector('[id*="project"]')
    if (portfolioSection) {
      portfolioSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 overflow-hidden">
      {/* Animated particles background */}
      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              animationDelay: `${Math.random() * 20}s`,
              animationDuration: `${Math.random() * 10 + 15}s`,
            }}
          />
        ))}
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse parallax"
          data-speed="0.3"
        ></div>
        <div
          className="absolute top-40 right-10 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000 parallax"
          data-speed="0.5"
        ></div>
        <div
          className="absolute bottom-20 left-20 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000 parallax"
          data-speed="0.4"
        ></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-20 flex flex-col items-center justify-center min-h-screen text-center">
        {/* Profile Photo */}
        <div className="mb-8 relative group animate-on-scroll" data-animation="animate-scale-in">
          <div className="w-40 h-40 rounded-full bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 p-1 animate-glow">
            <img
              src="https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/689b0ab9764be3db152abe95.jpeg"
              alt="Niyamul Islam Profile"
              className="w-full h-full rounded-full object-cover border-4 border-slate-700 shadow-2xl group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-cyan-400 rounded-full border-3 border-slate-700 animate-bounce"></div>
        </div>

        {/* Main Heading */}
        <h1
          className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight animate-on-scroll"
          data-animation="animate-fade-in-up"
        >
          <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
            Niyamul Islam
          </span>
          <br />
          <span
            className={`text-2xl md:text-4xl font-light text-slate-300 transition-all duration-300 ${
              isVisible ? "opacity-100 transform translate-y-0" : "opacity-0 transform -translate-y-2"
            }`}
            style={{ minHeight: "3rem", display: "inline-block" }}
          >
            {rotatingTexts[currentTextIndex]}
          </span>
        </h1>

        {/* Subheading */}
        <p
          className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl leading-relaxed animate-on-scroll animation-delay-200"
          data-animation="animate-fade-in-up"
        >
          Turning your vision into high-quality digital solutions
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full max-w-2xl justify-center animate-on-scroll animation-delay-400"
          data-animation="animate-slide-in-bottom"
        >
          <a
            href="https://www.upwork.com/freelancers/~010f634a8b80365e7b"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 sm:gap-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 group hover-lift animate-glow min-h-[48px] sm:min-h-[56px]"
          >
            <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
            Hire Me
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <button
            onClick={scrollToPortfolio}
            className="flex items-center justify-center gap-2 sm:gap-3 bg-slate-800 border-2 border-blue-500 text-cyan-400 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 group hover-lift min-h-[48px] sm:min-h-[56px]"
          >
            <span className="whitespace-nowrap">See Projects</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Scroll Indicator */}
        <div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce animate-on-scroll animation-delay-600"
          data-animation="animate-fade-in-up"
        >
          <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-cyan-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </header>
  )
}
