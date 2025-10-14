"use client"

import type React from "react"
import { useEffect, useState } from "react"

export const StickyBookingHeader: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky header after scrolling down 300px
      setIsVisible(window.scrollY > 300)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleClick = () => {
    window.open("https://niyamul.octopi-digital.com/", "_blank", "noopener,noreferrer")
  }

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div
        onClick={handleClick}
        className="bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 text-white py-3 px-4 cursor-pointer hover:shadow-2xl transition-all duration-300 hover:brightness-110"
      >
        <div className="container mx-auto text-center">
          <p className="text-sm sm:text-base md:text-lg font-semibold">
            Click here to book a{" "}
            <span className="bg-yellow-300 text-slate-900 px-2 py-1 rounded font-bold">Free 30 Minutes</span>{" "}
            consultation
          </p>
        </div>
      </div>
    </div>
  )
}
