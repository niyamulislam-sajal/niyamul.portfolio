import type React from "react"
import { Github, ExternalLink, Heart } from "lucide-react"

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-slate-900 to-black text-white py-12">
      <div className="container mx-auto px-6">
        <div className="text-center">
          {/* Social Links */}
          <div className="flex justify-center gap-6 mb-8 animate-on-scroll" data-animation="animate-fade-in-up">
            <a
              href="https://github.com/niyamulislam"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-slate-700 to-slate-800 p-3 rounded-full hover:scale-110 transition-transform duration-300 hover:shadow-xl hover-lift"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://www.upwork.com/freelancers/~010f634a8b80365e7b"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-cyan-500 to-blue-500 p-3 rounded-full hover:scale-110 transition-transform duration-300 hover:shadow-xl hover-lift animate-glow"
            >
              <ExternalLink className="w-6 h-6" />
            </a>
          </div>

          {/* Name */}
          <h3
            className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-4 animate-on-scroll animation-delay-200"
            data-animation="animate-fade-in-up"
          >
            Niyamul Islam
          </h3>

          {/* Tagline */}
          <p
            className="text-slate-400 mb-6 max-w-md mx-auto animate-on-scroll animation-delay-400"
            data-animation="animate-fade-in-up"
          >
            Full Stack Developer & AI Voice Agent Expert committed to turning your vision into reality
          </p>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent mb-6"></div>

          {/* Copyright */}
          <div
            className="flex flex-col md:flex-row justify-center items-center gap-2 text-sm text-slate-500 animate-on-scroll animation-delay-600"
            data-animation="animate-fade-in-up"
          >
            <p>© {new Date().getFullYear()} Niyamul Islam. All rights reserved.</p>
            <div className="hidden md:block text-slate-600">•</div>
            <p className="flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-cyan-400" /> for amazing clients
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
