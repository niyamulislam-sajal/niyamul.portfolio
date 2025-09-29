"use client"

import type React from "react"
import { useState } from "react"
import { ArrowRight, ExternalLink } from "lucide-react"

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Handle form submission here
  }

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-on-scroll" data-animation="animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Let's Work{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
              Together
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 mx-auto rounded-full"></div>
        </div>

        {/* CTA Section */}
        <div
          className="max-w-4xl mx-auto mb-16 animate-on-scroll animation-delay-200"
          data-animation="animate-fade-in-up"
        >
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-2xl p-6 sm:p-8 text-center hover-lift">
            <h3 className="text-xl sm:text-2xl font-bold mb-4">Ready to Start Your Project?</h3>
            <p className="text-base sm:text-lg mb-6">
              Click "Invite to Job", send me a message, and let's schedule a call!
            </p>
            <div className="flex justify-center max-w-2xl mx-auto">
              <a
                href="https://www.upwork.com/freelancers/~010f634a8b80365e7b"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 sm:gap-3 bg-slate-800 text-cyan-400 px-5 sm:px-6 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base hover:scale-105 transition-all duration-300 hover-lift min-h-[48px] sm:min-h-[52px]"
              >
                <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="whitespace-nowrap">Hire Me on Upwork</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-6 justify-center text-xs sm:text-sm">
              <p className="flex items-center justify-center gap-2">
                <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                <strong>61</strong> Total Projects Completed
              </p>
              <p className="flex items-center justify-center gap-2">
                <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                <strong>1,900+</strong> Hours of Experience
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
