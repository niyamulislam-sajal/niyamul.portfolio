import React from 'react';
import { Award, CheckCircle, Medal, Star } from 'lucide-react';

export const Achievements: React.FC = () => {
  const achievements = [
    {
      icon: <Star className="w-8 h-8" />,
      title: "Exceptional Job Success Rate",
      description: "Consistently delivering outstanding results for clients",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Medal className="w-8 h-8" />,
      title: "Certified Expert",
      description: "Sales Funnel & Web Development Specialist",
      color: "from-cyan-500 to-blue-500"
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Platform Mastery",
      description: "Experienced with Kajabi, Instapage, LeadPages, and custom integrations",
      color: "from-slate-600 to-blue-600"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-on-scroll" data-animation="animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent animate-gradient">Achievements</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="relative group animate-on-scroll"
              data-animation="animate-scale-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${achievement.color} rounded-2xl blur-lg opacity-70 group-hover:opacity-100 transition-opacity duration-300`}></div>
              <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-600 hover:bg-slate-700/50 transition-all duration-300 hover-lift">
                <div className="flex justify-center mb-6">
                  <div className={`p-4 bg-gradient-to-r ${achievement.color} rounded-full`}>
                    {achievement.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center mb-4">{achievement.title}</h3>
                <p className="text-center text-slate-300">{achievement.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16 animate-on-scroll animation-delay-600" data-animation="animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-full font-bold text-lg hover-lift animate-glow">
            <Award className="w-6 h-6" />
            🥇 Ready to deliver exceptional results for your project!
          </div>
        </div>
      </div>
    </section>
  );
};
