"use client"

import type React from "react"
import { Calendar } from "lucide-react"

export const TrustedClients: React.FC = () => {
  const clientImages = [
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daf2793bad8381086df69d.png",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daf27959de571fbb4dc57a.png",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daed626cca5b74755313c4.png",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daed62d6293ba5110e90d2.png",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daed62814115dba0d11d64.png",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daed62fab70082bd02a3a0.png",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daed620678d426a4d70d9b.png",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daed6ff2a4d308f75c22c9.jpeg",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daed6e6cca5b1c86531513.jpeg",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daed6e6cca5b11a9531514.jpeg",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daed6ffab700aa6f02a4d9.jpeg",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daed6e0678d467c8d70f0a.jpeg",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daed6f6cca5b63fb531518.jpeg",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daed6e0678d4106ed70f09.jpeg",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daed6e9ab17535d8b8b5bc.jpeg",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daed6e0678d42243d70f08.jpeg",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daed6e81411590aed11eb5.jpeg",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daed6e3bad83e908696936.jpeg",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daed623db19b43054a2c9d.png",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daed623db19b3df94a2c9c.png",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daed62fab700014902a39f.png",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daed62d6293b61660e90d3.png",
    "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68daf279f2a4d371e361e1e9.png",
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 animate-on-scroll" data-animation="animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
              Global Clients
            </span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-3xl mx-auto mb-6 leading-relaxed">
            Snapshots from real client meetings, showcasing authentic collaborations and lasting partnerships.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 mx-auto rounded-full"></div>
        </div>

        {/* Image Grid */}
        <div className="max-w-7xl mx-auto mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {clientImages.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-600 hover:border-cyan-400 transition-all duration-300 hover-lift animate-on-scroll"
                data-animation="animate-scale-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`Client meeting ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center animate-on-scroll animation-delay-400" data-animation="animate-fade-in-up">
          <a
            href="https://niyamul.octopi-digital.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 bg-[length:200%_100%] text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 hover-lift animate-glow group"
          >
            <Calendar className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
            Book a Free Consultation
          </a>
        </div>
      </div>
    </section>
  )
}
