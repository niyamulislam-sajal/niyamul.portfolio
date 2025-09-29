import type React from "react"
import { Award, Clock, Heart, Target } from "lucide-react"

export const About: React.FC = () => {
  const badges = [
    { icon: <Award className="w-5 h-5" />, text: "TOP RATED!", color: "bg-gradient-to-r from-blue-500 to-cyan-500" },
    {
      icon: <Clock className="w-5 h-5" />,
      text: "1,700+ HOURS LOGGED",
      color: "bg-gradient-to-r from-slate-600 to-blue-600",
    },
    {
      icon: <Target className="w-5 h-5" />,
      text: "HIGH-QUALITY DELIVERY",
      color: "bg-gradient-to-r from-cyan-500 to-blue-500",
    },
    {
      icon: <Heart className="w-5 h-5" />,
      text: "LONG-TERM RELATIONSHIPS",
      color: "bg-gradient-to-r from-blue-600 to-slate-600",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-r from-slate-800 to-slate-700">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-on-scroll" data-animation="animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            About <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* About Text */}
          <div
            className="bg-slate-800/50 backdrop-blur-sm border border-slate-600 rounded-2xl shadow-xl p-6 sm:p-8 md:p-12 mb-12 relative overflow-hidden hover-lift animate-on-scroll animation-delay-200"
            data-animation="animate-scale-in"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600"></div>
            <p className="text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed text-center">
              I am a full-time freelancer with extensive experience in{" "}
              <span className="font-semibold text-cyan-400">Web Design</span>,{" "}
              <span className="font-semibold text-blue-400">Development</span>, and{" "}
              <span className="font-semibold text-cyan-300">Automation</span>. Known for delivering high-quality
              products on time, I am committed to exceeding client expectations through precision, creativity, and
              dedication.
            </p>
            <div className="mt-6 text-center">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-slate-400">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                  <strong className="text-cyan-400">61</strong> Total Projects
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                  <strong className="text-blue-400">1,900+</strong> Hours Logged
                </span>
              </div>
            </div>
          </div>

          {/* Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {badges.map((badge, index) => (
              <div
                key={index}
                className={`${badge.color} text-white rounded-2xl p-4 sm:p-6 text-center hover:scale-105 transition-transform duration-300 shadow-lg hover-lift animate-on-scroll stagger-${index + 1} min-h-[100px] sm:min-h-[120px] flex flex-col items-center justify-center`}
                data-animation="animate-fade-in-up"
              >
                <div className="flex justify-center mb-2 sm:mb-3">{badge.icon}</div>
                <p className="font-bold text-xs sm:text-sm leading-tight">{badge.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
