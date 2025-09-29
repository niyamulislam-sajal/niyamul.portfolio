import React from 'react';
import { Code, Database, Globe, Layers, Settings, Trophy } from 'lucide-react';

export const Skills: React.FC = () => {
  const coreSkills = [
    { icon: <Trophy className="w-8 h-8" />, title: "Sales Funnel", color: "from-blue-500 to-cyan-500" },
    { icon: <Globe className="w-8 h-8" />, title: "Landing Page", color: "from-cyan-500 to-blue-500" },
    { icon: <Code className="w-8 h-8" />, title: "Web Design & Development", color: "from-slate-600 to-blue-600" },
    { icon: <Settings className="w-8 h-8" />, title: "CRM Automations", color: "from-blue-600 to-slate-600" },
    { icon: <Database className="w-8 h-8" />, title: "API Integrations", color: "from-cyan-600 to-blue-600" },
    { icon: <Layers className="w-8 h-8" />, title: "AI Voice Agent Setup", color: "from-blue-500 to-cyan-600" },
  ];

  const crmPlatforms = [
    { 
      name: "Go High Level", 
      logo: "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68a1bf5e9133122635b62df6.png" 
    },
    { 
      name: "Airtable", 
      logo: "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68a1bf5e6d531f7556e6873c.png" 
    },
    { 
      name: "System.io", 
      logo: "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68a1c328debb9970b465c886.png" 
    },
    { 
      name: "Kajabi", 
      logo: "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68a1bf5e6d531f95f2e6873b.png" 
    },
    { 
      name: "ClickFunnels", 
      logo: "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68a1bf5ed7c4348257d8757b.png" 
    }
  ];

  const frontendDev = [
    { 
      name: "WordPress", 
      logo: "https://s.w.org/style/images/about/WordPress-logotype-wmark.png" 
    },
    { 
      name: "Divi", 
      logo: "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68a1c329debb99805265c88a.png" 
    },
    { 
      name: "Elementor", 
      logo: "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68a1c3281b4963a2acf2878d.png" 
    },
    { 
      name: "Bricks", 
      logo: "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68a1c328d7c4347fdbd8ac07.png" 
    },
    { 
      name: "Shopify", 
      logo: "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68a1c328913312ba65b6698e.png" 
    },
    { 
      name: "Custom React", 
      logo: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" 
    },
    { 
      name: "JavaScript", 
      logo: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png" 
    },
    { 
      name: "TypeScript", 
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/4c/Typescript_logo_2020.svg" 
    },
    { 
      name: "Tailwind CSS", 
      logo: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg" 
    },
    { 
      name: "Figma", 
      logo: "https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg" 
    }
  ];

  const integrations = [
    { 
      name: "Zapier", 
      logo: "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68a1c3289133121713b6698c.png" 
    },
    { 
      name: "Make.com", 
      logo: "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68a1c3291b4963c126f28799.png" 
    },
    { 
      name: "Pabbly Connect", 
      logo: "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68a1c3281b49632129f28790.png" 
    },
    { 
      name: "Custom API", 
      logo: null 
    }
  ];

  const aiAgents = [
    { 
      name: "VAPI AI Agent", 
      logo: "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68a1c329913312aea1b66993.png" 
    },
    { 
      name: "RetellAI", 
      logo: "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68a1c3286d531f5260e6ba32.png" 
    },
    { 
      name: "Call Rail Setup", 
      logo: "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68a1c328d7c4342728d8ac0a.png" 
    },
    { 
      name: "Nedzo", 
      logo: "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68a1c328d7c4347881d8ac08.png" 
    },
    { 
      name: "Synthflow", 
      logo: "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68a1c3299133121fdab66992.png" 
    },
    { 
      name: "Closebot", 
      logo: "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68a1c3289133127650b6698d.png" 
    },
    { 
      name: "Sendgrid", 
      logo: "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68a1c3281b4963d382f2878f.png" 
    },
    { 
      name: "Twilio", 
      logo: "https://storage.googleapis.com/msgsndr/FFZVCsG7Awyv1RFevnwQ/media/68a1c3281b4963e680f28791.png" 
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-on-scroll" data-animation="animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent animate-gradient">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 mx-auto rounded-full"></div>
        </div>

        {/* Core Skills */}
        <div className="mb-20">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-12 animate-on-scroll animation-delay-200" data-animation="animate-fade-in-up">Core Skills 🏆</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreSkills.map((skill, index) => (
              <div
                key={index}
                className={`bg-gradient-to-r ${skill.color} rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-300 shadow-xl hover-lift animate-on-scroll stagger-${(index % 6) + 1}`}
                data-animation="animate-scale-in"
              >
                <div className="flex justify-center mb-4">
                  {skill.icon}
                </div>
                <h4 className="text-lg font-bold">{skill.title}</h4>
              </div>
            ))}
          </div>
        </div>

        {/* CRM & Marketing Platforms */}
        <div className="mb-20">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-12 animate-on-scroll animation-delay-200" data-animation="animate-fade-in-up">
            CRM & Marketing Platforms ⏹
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {crmPlatforms.map((platform, index) => (
              <div
                key={index}
                className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 hover:bg-slate-700/50 transition-all duration-300 border border-slate-600 hover-lift animate-on-scroll group"
                data-animation="animate-fade-in-left"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 mb-4 flex items-center justify-center bg-white rounded-lg p-2 group-hover:scale-110 transition-transform duration-300">
                    <img 
                      src={platform.logo} 
                      alt={platform.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <p className="text-center font-semibold text-slate-300 group-hover:text-cyan-400 transition-colors duration-300">{platform.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Frontend Development */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-12 animate-on-scroll animation-delay-400" data-animation="animate-fade-in-up">
            Frontend Development Expertise ✅
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {frontendDev.map((tech, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-slate-700/50 to-blue-900/50 backdrop-blur-sm rounded-xl p-6 hover:from-slate-600/50 hover:to-blue-800/50 transition-all duration-300 border border-slate-600 hover-lift animate-on-scroll group"
                data-animation="animate-fade-in-right"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col items-center">
                  {tech.logo && (
                    <div className="w-16 h-16 mb-4 flex items-center justify-center bg-white rounded-lg p-2 group-hover:scale-110 transition-transform duration-300">
                      <img 
                        src={tech.logo} 
                        alt={tech.name}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                  )}
                  <p className="font-semibold text-slate-300 text-center group-hover:text-cyan-400 transition-colors duration-300">{tech.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Third Party Integrations */}
        <div className="mt-20">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-12 animate-on-scroll animation-delay-600" data-animation="animate-fade-in-up">
            Third Party Integrations 🔗
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {integrations.map((integration, index) => (
              <div
                key={index}
                className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 hover:bg-slate-700/50 transition-all duration-300 border border-slate-600 hover-lift animate-on-scroll group"
                data-animation="animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col items-center">
                  {integration.logo && (
                    <div className="w-16 h-16 mb-4 flex items-center justify-center bg-white rounded-lg p-2 group-hover:scale-110 transition-transform duration-300">
                      <img 
                        src={integration.logo} 
                        alt={integration.name}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                  )}
                  <p className="text-center font-semibold text-slate-300 group-hover:text-cyan-400 transition-colors duration-300">{integration.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Voice Agents */}
        <div className="mt-20">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-12 animate-on-scroll animation-delay-800" data-animation="animate-fade-in-up">
            AI Voice Agent Setup 🤖
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aiAgents.map((agent, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 backdrop-blur-sm rounded-xl p-6 hover:from-blue-800/50 hover:to-cyan-800/50 transition-all duration-300 border border-slate-600 hover-lift animate-on-scroll group"
                data-animation="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col items-center">
                  {agent.logo && (
                    <div className="w-16 h-16 mb-4 flex items-center justify-center bg-white rounded-lg p-2 group-hover:scale-110 transition-transform duration-300">
                      <img 
                        src={agent.logo} 
                        alt={agent.name}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                  )}
                  <p className="font-semibold text-slate-300 text-center group-hover:text-cyan-400 transition-colors duration-300">{agent.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
