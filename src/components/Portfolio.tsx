"use client"

import type React from "react"

export const Portfolio: React.FC = () => {
  const behanceProjects = [
    "https://www.behance.net/embed/project/232057677?ilo0=1",
    "https://www.behance.net/embed/project/233941731?ilo0=1",
    "https://www.behance.net/embed/project/232731083?ilo0=1",
    "https://www.behance.net/embed/project/232048669?ilo0=1",
    "https://www.behance.net/embed/project/232053819?ilo0=1",
    "https://www.behance.net/embed/project/236245263?ilo0=1",
    "https://www.behance.net/embed/project/233941153?ilo0=1",
    "https://www.behance.net/embed/project/233934509?ilo0=1",
    "https://www.behance.net/embed/project/232055941?ilo0=1",
    "https://www.behance.net/embed/project/233867581?ilo0=1",
    "https://www.behance.net/embed/project/232732651?ilo0=1",
    "https://www.behance.net/embed/project/233933131?ilo0=1",
    "https://www.behance.net/embed/project/233866869?ilo0=1",
    "https://www.behance.net/embed/project/232058189?ilo0=1",
    "https://www.behance.net/embed/project/236243645?ilo0=1",
    "https://www.behance.net/embed/project/236311361?ilo0=1",
    "https://www.behance.net/embed/project/236244317?ilo0=1",
    "https://www.behance.net/embed/project/236118923?ilo0=1",
    "https://www.behance.net/embed/project/236314427?ilo0=1",
    "https://www.behance.net/embed/project/234103319?ilo0=1",
    "https://www.behance.net/embed/project/236408613?ilo0=1",
    "https://www.behance.net/embed/project/234587745?ilo0=1",
    "https://www.behance.net/embed/project/232052085?ilo0=1",
    "https://www.behance.net/embed/project/236458591?ilo0=1",
    "https://www.behance.net/embed/project/236171831?ilo0=1",
    "https://www.behance.net/embed/project/236459095?ilo0=1",
    "https://www.behance.net/embed/project/236472159?ilo0=1",
    "https://www.behance.net/embed/project/236445907?ilo0=1",
    "https://www.behance.net/embed/project/233869317?ilo0=1",
    "https://www.behance.net/embed/project/236448133?ilo0=1",
  ]

  const technologies = ["GoHighLevel", "Kajabi", "System.IO", "WordPress", "Shopify", "Ecommerce"]

  return (
    <section id="portfolio" className="py-20 bg-gradient-to-r from-slate-800 to-slate-700">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 animate-on-scroll" data-animation="animate-fade-in-up">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
              <span className="text-3xl sm:text-4xl">🎯</span>
              <span>All Projects</span>
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-sm sm:text-lg font-bold animate-glow">
                {behanceProjects.length} Projects
              </span>
            </h3>

            <div className="flex flex-wrap items-center justify-center gap-2 mt-4 mb-6">
              {technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-3 py-1 text-xs sm:text-sm font-medium text-cyan-300 bg-slate-700/70 border border-cyan-400/30 rounded-full hover:bg-slate-600/70 transition-colors duration-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {behanceProjects.map((projectUrl, index) => (
              <div
                key={index}
                className="bg-slate-700/50 rounded-xl p-4 hover:bg-slate-600/50 transition-all duration-300 border border-slate-500 hover:border-cyan-400 hover-lift animate-on-scroll"
                data-animation="animate-scale-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="relative w-full overflow-hidden rounded-lg" style={{ aspectRatio: "333.33 / 260.71" }}>
                  <iframe
                    src={projectUrl}
                    allowFullScreen
                    loading="lazy"
                    frameBorder="0"
                    allow="clipboard-write"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="absolute inset-0 w-full h-full rounded-lg"
                    style={{
                      border: "none",
                      overflow: "hidden",
                    }}
                    scrolling="no"
                    title={`Behance Project ${index + 1}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
