"use client"

import React from "react"
import { ExternalLink } from "lucide-react"

export const Portfolio: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = React.useState<string>("All")

  const allProjects = [
    // Funnels & Landing Pages
    {
      name: "Today's Tech",
      tech: "GoHighLevel",
      url: "https://app.todaystech.io/v2/preview/HQ6FUHuA3ABbv2aquhBr",
      category: "Funnel",
    },
    {
      name: "Tuff Digital Marketing",
      tech: "GoHighLevel",
      url: "https://app.gohighlevel.com/v2/preview/eRhfGtRf5cYbhdNXRONa?notrack=true",
      category: "Funnel",
    },
    {
      name: "Solar Energy",
      tech: "GoHighLevel",
      url: "https://app.mindwebsolutions.com/v2/preview/luaFZTndfzVxfaWxkgoe?notrack=true",
      category: "Funnel",
    },
    { name: "Nobtimed", tech: "GoHighLevel", url: "https://growth.nobtimed.com/", category: "Funnel" },
    {
      name: "OttoMatey",
      tech: "GoHighLevel",
      url: "https://app.gohighlevel.com/v2/preview/I3I1zxAa9VRl3OHVqhZi",
      category: "Funnel",
    },
    {
      name: "Semaglutide",
      tech: "GoHighLevel",
      url: "https://app.gohighlevel.com/v2/preview/U5WubYOQ1EvrwvbefnG0?notrack=true",
      category: "Funnel",
    },
    {
      name: "Idea Mining",
      tech: "GoHighLevel",
      url: "https://app.gohighlevel.com/v2/preview/FktS2MBWVAFYLCSnrZN7?notrack=true",
      category: "Funnel",
    },
    {
      name: "Beaute Optimal Landing Page",
      tech: "GoHighLevel",
      url: "https://beauteoptimalemedspa.com/mommymakeover",
      category: "Funnel",
    },
    {
      name: "Live More",
      tech: "GoHighLevel",
      url: "https://app.gohighlevel.com/v2/preview/apq6kka3mYRIjRxuPen8",
      category: "Funnel",
    },
    { name: "Mint Method", tech: "GoHighLevel", url: "https://gomintmethod.com/", category: "Funnel" },

    // Websites
    { name: "BokaBoss", tech: "Custom Website", url: "https://www.bokaboss.com/", category: "Website" },
    { name: "OptimalMD", tech: "GoHighLevel", url: "https://optimalmd.com/", category: "Website" },
    { name: "OdinAI", tech: "Custom Website", url: "https://www.odinai.net/", category: "Website" },
    { name: "One Two Six Design", tech: "Shopify", url: "https://onetwosixdesign.com/", category: "Website" },
    { name: "GoGlowMedia", tech: "WordPress", url: "https://goglowmedia.com/", category: "Website" },
    {
      name: "Dr Karen Richardson",
      tech: "GoHighLevel",
      url: "https://drkarenrichardson.com/programs",
      category: "Website",
    },
    { name: "Venus Restorative", tech: "GoHighLevel", url: "https://venuscenters.com/", category: "Website" },
    { name: "Distro Guys", tech: "GoHighLevel", url: "https://distroguys.com/", category: "Website" },
    { name: "Disruptr Marketing", tech: "GoHighLevel", url: "https://disruptrmarketing.com/", category: "Website" },
    { name: "IdeaMining", tech: "WordPress", url: "https://ideamining.com/", category: "Website" },
    { name: "Neurodiversity", tech: "GoHighLevel", url: "https://ndfnd.org/", category: "Website" },
    {
      name: "Home Equity",
      tech: "GoHighLevel",
      url: "https://www.homeequityprotectionprogram.com/",
      category: "Website",
    },
    {
      name: "Foundation to Success",
      tech: "GoHighLevel",
      url: "https://foundationstosuccess.com/",
      category: "Website",
    },
    { name: "Sylwia Pintus", tech: "GoHighLevel", url: "https://createlimitlessyou.com/", category: "Website" },
    {
      name: "Perth Hypnotherapy",
      tech: "System.io",
      url: "https://www.perthhypnotherapist.com.au/",
      category: "Website",
    },
    { name: "Vesta", tech: "Shopify", url: "https://vestahome.com/", category: "Website" },
    { name: "Renua Medspa", tech: "GoHighLevel", url: "https://beauteoptimalemedspa.com/", category: "Website" },
    {
      name: "London Language Club",
      tech: "GoHighLevel",
      url: "https://londonlanguageclub.co.uk/",
      category: "Website",
    },
    {
      name: "Tuff Digital Marketing Agency",
      tech: "GoHighLevel",
      url: "https://tuffdigitalmarketing.com/",
      category: "Website",
    },

    // WordPress Websites
    { name: "Birchwood", tech: "WordPress", url: "https://birchwood.bokaboss.com/", category: "WordPress" },
    { name: "UIDF", tech: "WordPress", url: "https://uidf.org/", category: "WordPress" },
    { name: "Weight Loss", tech: "WordPress", url: "https://weightloss-clinics.com/", category: "WordPress" },
    { name: "GLscapes", tech: "WordPress", url: "https://www.glscapesinc.com/", category: "WordPress" },

    // Custom React & AI Platforms
    { name: "OptimalMD AI", tech: "Custom Website", url: "#", category: "Custom Website" },
    { name: "Lux U Digital", tech: "Custom Website", url: "#", category: "Custom Website" },
    { name: "OptimalMD Reseller", tech: "Custom Website", url: "#", category: "Custom Website" },
    { name: "Chandler Cook Fitzgelard", tech: "Custom Website", url: "#", category: "Custom Website" },
    { name: "Bcraft", tech: "Custom Website", url: "#", category: "Custom Website" },
  ]

  const uniqueTechnologies = ["All", ...Array.from(new Set(allProjects.map((project) => project.tech)))]

  const filteredProjects =
    selectedFilter === "All" ? allProjects : allProjects.filter((project) => project.tech === selectedFilter)

  const ImageCarousel = ({ images, projectName }: { images: string[]; projectName: string }) => {
    const [currentImageIndex, setCurrentImageIndex] = React.useState(0)
    const [isHovered, setIsHovered] = React.useState(false)
    const intervalRef = React.useRef<NodeJS.Timeout | null>(null)

    React.useEffect(() => {
      if (isHovered && images.length > 1) {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length)
        intervalRef.current = setInterval(() => {
          setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length)
        }, 1500)
      } else {
        if (intervalRef.current) {
          clearInterval(intervalRef.current)
          intervalRef.current = null
        }
      }

      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current)
        }
      }
    }, [isHovered, images.length])

    return (
      <div
        className="relative w-full h-48 mb-4 rounded-lg overflow-hidden bg-slate-600"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false)
          setCurrentImageIndex(0)
        }}
      >
        {images.map((image, index) => (
          <img
            key={index}
            src={image || "/placeholder.svg"}
            alt={`${projectName} preview ${index + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              index === currentImageIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        {images.length > 1 && (
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
            {images.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                  index === currentImageIndex ? "bg-cyan-400" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    )
  }

  const ProjectCard = ({
    project,
    index,
  }: { project: { name: string; tech: string; url: string; category: string }; index: number }) => (
    <div
      className="bg-slate-700/50 rounded-xl p-4 sm:p-5 hover:bg-slate-600/50 transition-all duration-300 border border-slate-500 hover:border-cyan-400 hover-lift group animate-on-scroll"
      data-animation="animate-scale-in"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <ImageCarousel images={websiteImages[project.name] || []} projectName={project.name} />
      <h5 className="font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300 text-base sm:text-lg">
        {project.name}
      </h5>
      <div className="flex flex-wrap gap-2 mb-4">
        <p className="text-xs text-cyan-400 font-medium bg-cyan-400/10 px-2 py-1 rounded-full inline-block">
          {project.tech}
        </p>
        <p className="text-xs text-purple-400 font-medium bg-purple-400/10 px-2 py-1 rounded-full inline-block">
          {project.category}
        </p>
      </div>
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 sm:px-5 py-2.5 sm:py-3 rounded-lg text-sm font-semibold hover:scale-105 transition-transform duration-300 hover:shadow-lg animate-glow w-full min-h-[44px]"
      >
        <ExternalLink className="w-4 h-4" />
        View Project
      </a>
    </div>
  )

  const FilterButtons = ({
    technologies,
    selectedFilter,
    onFilterChange,
    projectsArray,
  }: {
    technologies: string[]
    selectedFilter: string
    onFilterChange: (filter: string) => void
    projectsArray?: any[]
  }) => (
    <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 px-4">
      {technologies.map((tech) => (
        <button
          key={tech}
          onClick={() => onFilterChange(tech)}
          className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-full font-semibold transition-all duration-300 text-xs sm:text-sm min-h-[40px] sm:min-h-[44px] ${
            selectedFilter === tech
              ? "bg-gradient-to-r from-cyan-400 to-blue-400 text-white shadow-lg scale-105"
              : "bg-slate-600/50 text-slate-300 hover:bg-slate-500/50 hover:text-white"
          }`}
        >
          {tech}{" "}
          {tech !== "All" &&
            projectsArray &&
            `(${tech === "All" ? projectsArray.length : projectsArray.filter((p) => p.tech === tech).length})`}
        </button>
      ))}
    </div>
  )

  const websiteImages: { [key: string]: string[] } = {
    BokaBoss: [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6e015a7a35b5444b3b9a8.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6e015a7a35b7ac0b3b9a9.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6e015a3a111a51e06c071.png",
    ],
    OptimalMD: [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6e1a1a3a11154e906f8d5.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6e1a2ce523c2cf51894ca.png",
    ],
    OdinAI: [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6e25de2fbdd15a12a3aeb.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6e25d5f326c5b10c23a8a.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6e2a2a3a1110cc00727da.png",
    ],
    "OptimalMD AI": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6e436a3a111e0d6076314.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6e435e2fbdd072a2a8239.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6e4365f326c7952c276f0.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6e45648220c48e41c6a90.png",
    ],
    "One Two Six Design": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6e59f48220ca4751cbb34.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6e5235f326c28afc2b50f.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6e5e35f326c452fc2df98.png",
    ],
    "Lux U Digital": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6e637ce523cc6be197af2.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6e637e2fbdd28532b12c0.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6e637e2fbdd6dbd2b12bf.png",
    ],
    GoGlowMedia: [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6e7ac5f326ca4b1c3385b.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6e7acce523c5d3d19b76b.png",
    ],
    "Venus Restorative": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f0005f326c061dc4890e.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f0005f326c326fc4890f.png",
    ],
    GLscapes: [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f04f63f04779537c8461.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f04fce523c482e1fb8dd.png",
    ],
    "Idea Mining": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f0c5e2fbdd40722cd3aa.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f0c5e2fbdd5b0b2cd3ab.png",
    ],
    "Weight Loss": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f1bbe2fbdd0a332cf6cb.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f1bb63f047ad3a7ccb96.png",
    ],
    Semaglutide: [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f218e2fbddc0ce2d00d2.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f21848220cdd911ebbb1.png",
    ],
    "Tuff Digital Marketing": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f292e2fbdd6c502d1034.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f29248220ceeb11ec94a.png",
    ],
    "Chandler Cook Fitzgelard": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f3985f326cf186c5147d.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f398ce523c84c41b7d9c.png",
    ],
    Bcraft: [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f45448220c166d1f0f3e.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f4541602c184db0de719.png",
    ],
    Neurodiversity: [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f50048220cd7911f3494.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f5001602c159f20e113f.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f5005f326c1e5fc55b2f.png",
    ],
    "OptimalMD Reseller": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f5b2ce523c86ce1c10fb.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f5b25f326c6f48c59eb6.png",
    ],
    "Dr Karen Richardson": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f63b1602c167f90e750e.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f63b1602c14f9a0e750d.png",
    ],
    "Today's Tech": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f69e1602c187250e82e8.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f69ece523cc6ab1c38ef.png",
    ],
    "Solar Energy": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f6efce523c22411c4869.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f6ef1602c1587b0e96d6.png",
    ],
    Nobtimed: [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f76c1602c1e2460ea417.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f76cce523cd4c51c5588.png",
    ],
    "Disruptr Marketing": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f7db5f326c3823c5fdac.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f7db1602c19edb0eba3a.png",
    ],
    "Tuff Digital Marketing Agency": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f83de2fbdd1f912e287d.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f83d1602c151340ec974.png",
    ],
    "Distro Guys": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f8ae48220ca87b1ff1ab.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f8aee2fbdd18002e37d6.png",
    ],
    OttoMatey: [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f972ce523c31fa1ca19b.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6f97248220c4656200d9d.png",
    ],
    IdeaMining: [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6fa3948220c52da202a1d.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6fa3948220c8703202a1e.png",
    ],
    "Beaute Optimal Landing Page": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6faa85f326c7986c665bf.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6faa85f326c1719c665d3.png",
    ],
    "Home Equity": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6fb90ce523c67fb1cf71e.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a6fb9048220cfd142076c4.png",
    ],
    "Foundation to Success": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a701d3ce523ca7911ed706.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a701d31602c138eb113473.png",
    ],
    "Live More": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a7044de2fbdd81c9310870.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a7044dce523cb6c31f4044.png",
    ],
    "Sylwia Pintus": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a704e1e2fbdd30bc3129d0.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a704e15f326cd76fc8fa83.png",
    ],
    "Mint Method": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a70548ce523c7b061f6efd.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a705481602c1149d11d184.png",
    ],
    "Perth Hypnotherapy": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a705a7ce523c65561f7b27.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a705a748220cbaf6230052.png",
    ],
    Vesta: [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a705fb5f326c805ac9283d.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a705fbe2fbddfa09315244.png",
    ],
    Birchwood: [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a706f148220c89e4233771.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a706f15f326c06c9c95470.png",
    ],
    UIDF: [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a7073c5f326c64e1c95d78.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a7073cce523c2e4e1fb8dd.png",
    ],
    "Renua Medspa": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a707e61602c1088b1240fa.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a707e65f326ce548c97474.png",
    ],
    "London Language Club": [
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a7084a01ecc93d75de7a79.png",
      "https://storage.googleapis.com/msgsndr/VrTTgjMoHCZk4jeKOm9F/media/68a7084a01ecc91ee5de7a7a.png",
    ],
  }

  return (
    <section id="portfolio" className="py-20 bg-gradient-to-r from-slate-800 to-slate-700">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-on-scroll" data-animation="animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Portfolio{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
              Showcase
            </span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg mb-6">
            Explore all {allProjects.length} projects across different technologies and platforms
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div>
            <div className="text-center mb-12 animate-on-scroll" data-animation="animate-fade-in-up">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
                <span className="text-3xl sm:text-4xl">🎯</span>
                <span>All Projects</span>
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-sm sm:text-lg font-bold animate-glow">
                  {filteredProjects.length} Projects
                </span>
              </h3>
              <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 mx-auto rounded-full"></div>
            </div>

            <FilterButtons
              technologies={uniqueTechnologies}
              selectedFilter={selectedFilter}
              onFilterChange={setSelectedFilter}
              projectsArray={allProjects}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filteredProjects.map((project, index) => (
                <ProjectCard key={`${project.name}-${index}`} project={project} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
