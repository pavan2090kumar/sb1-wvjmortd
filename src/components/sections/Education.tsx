import React, { useRef } from 'react';
import { GraduationCap, Upload, Calendar, Award, MapPin, BookOpen, Star } from 'lucide-react';
import { useData } from '../../context/DataContext';

interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  grade: string;
  location: string;
  image?: string;
}

export const Education: React.FC = () => {
  const { data, updateData } = useData();
  const fileInputRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});

  const educationData: EducationItem[] = [
    {
      id: 'gat',
      institution: 'Global Academy of Technology',
      degree: 'Bachelor of Engineering, Artificial Intelligence and Machine Learning',
      duration: '2022-2026',
      grade: '9.7 CGPA (Upto 5th Semester)',
      location: 'Rajarajeshwarinagar, Bengaluru, Karnataka'
    },
    {
      id: 'ams',
      institution: 'A.M.S Pre-University Composite Aided College',
      degree: '1st and 2nd PUC (PCMB)',
      duration: '2020-2022',
      grade: '95%',
      location: 'Bengaluru, Karnataka'
    },
    {
      id: 'jve',
      institution: 'JnanaVardhaka English School',
      degree: 'KSEEB - SSLC',
      duration: '2019-2020',
      grade: '91%',
      location: 'Bengaluru, Karnataka'
    }
  ];

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>, institutionId: string) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        const updatedEducationImages = {
          ...data.educationImages,
          [institutionId]: imageUrl
        };
        updateData({ educationImages: updatedEducationImages });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-slate-900 via-emerald-900/10 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Floating Academic Icons */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute text-emerald-400/10 animate-float"
            style={{
              left: `${5 + (i * 8)}%`,
              top: `${10 + (i * 7)}%`,
              animationDelay: `${i * 0.5}s`,
              fontSize: `${16 + Math.random() * 12}px`
            }}
          >
            {[GraduationCap, BookOpen, Star, Award][i % 4]({ size: 20 })}
          </div>
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="relative inline-block mb-8">
            <div className="absolute -inset-6 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 rounded-full opacity-75 blur-2xl animate-pulse"></div>
            <div className="relative w-24 h-24 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl flex items-center justify-center transform rotate-12 hover:rotate-0 transition-all duration-700">
              <GraduationCap size={48} className="text-white" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-full animate-shimmer"></div>
            </div>
          </div>
          
          <h2 className="text-5xl lg:text-7xl font-black text-white mb-6">
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Academic
            </span>
            <br />
            <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Excellence
            </span>
          </h2>
          
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Journey through academic excellence and continuous learning achievements
          </p>
        </div>

        <div className="space-y-12">
          {educationData.map((item, index) => (
            <div
              key={item.id}
              className="group relative"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Timeline Line */}
              {index < educationData.length - 1 && (
                <div className="absolute left-1/2 transform -translate-x-1/2 top-full w-1 h-12 bg-gradient-to-b from-emerald-500 to-transparent z-10"></div>
              )}
              
              {/* Glowing Border Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 rounded-3xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
              
              <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-3xl overflow-hidden border border-slate-700/50 hover:border-emerald-500/50 transition-all duration-500 transform hover:scale-[1.02] hover:-translate-y-2">
                <div className="grid lg:grid-cols-5 gap-8 items-center p-8">
                  
                  {/* Institution Logo/Image */}
                  <div className="flex justify-center lg:justify-start">
                    <div className="relative group/logo">
                      <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl blur opacity-50 group-hover/logo:opacity-100 transition-opacity duration-300"></div>
                      <div className="relative w-32 h-32 rounded-2xl bg-gradient-to-br from-emerald-900/20 to-teal-900/20 border-2 border-emerald-500/30 flex items-center justify-center overflow-hidden group-hover:scale-110 transition-transform duration-500">
                        {data.educationImages?.[item.id] ? (
                          <img
                            src={data.educationImages[item.id]}
                            alt={item.institution}
                            className="w-full h-full object-cover rounded-xl"
                          />
                        ) : (
                          <div className="relative">
                            <GraduationCap size={48} className="text-emerald-400" />
                            {/* Animated Sparkles */}
                            <div className="absolute inset-0 overflow-hidden">
                              {[...Array(3)].map((_, i) => (
                                <Star
                                  key={i}
                                  size={12}
                                  className="absolute text-emerald-300/50 animate-twinkle"
                                  style={{
                                    left: `${20 + (i * 20)}%`,
                                    top: `${20 + (i * 20)}%`,
                                    animationDelay: `${i * 0.5}s`
                                  }}
                                />
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {/* Holographic Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 translate-x-full group-hover/logo:translate-x-[-200%] transition-transform duration-1000"></div>
                      </div>
                      
                      <button
                        onClick={() => fileInputRefs.current[item.id]?.click()}
                        className="absolute -bottom-2 -right-2 bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-full shadow-2xl transform hover:scale-125 transition-all duration-300 opacity-0 group-hover:opacity-100"
                      >
                        <Upload size={16} />
                      </button>
                      
                      <input
                        ref={(el) => (fileInputRefs.current[item.id] = el)}
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, item.id)}
                        className="hidden"
                      />
                    </div>
                  </div>

                  {/* Institution Details */}
                  <div className="lg:col-span-3 space-y-4 text-center lg:text-left">
                    <h3 className="text-3xl font-bold text-white group-hover:text-emerald-400 transition-colors duration-300">
                      {item.institution}
                    </h3>
                    <p className="text-xl text-slate-300 font-medium leading-relaxed">
                      {item.degree}
                    </p>
                    <div className="flex items-center justify-center lg:justify-start text-slate-400">
                      <MapPin size={18} className="mr-2 text-emerald-400" />
                      <span>{item.location}</span>
                    </div>
                  </div>

                  {/* Achievement Details */}
                  <div className="space-y-4 text-center">
                    <div className="relative">
                      <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl blur opacity-50"></div>
                      <div className="relative bg-slate-900/80 backdrop-blur-sm rounded-xl p-4 border border-emerald-500/30">
                        <div className="flex items-center justify-center mb-2">
                          <Calendar size={20} className="text-emerald-400 mr-2" />
                          <span className="text-emerald-300 font-bold">{item.duration}</span>
                        </div>
                        <div className="flex items-center justify-center">
                          <Award size={20} className="text-yellow-400 mr-2" />
                          <span className="text-white font-bold text-lg">{item.grade}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Progress Indicator */}
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full transition-all duration-1000 group-hover:animate-pulse"
                        style={{ 
                          width: item.id === 'gat' ? '97%' : item.id === 'ams' ? '95%' : '91%' 
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
                
                {/* Bottom Accent Line */}
                <div className="h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Academic Stats */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          {[
            { label: 'Current CGPA', value: '9.7', icon: Star, color: 'from-yellow-500 to-orange-500' },
            { label: 'Years of Study', value: '3+', icon: Calendar, color: 'from-emerald-500 to-teal-500' },
            { label: 'Academic Excellence', value: '95%+', icon: Award, color: 'from-purple-500 to-pink-500' }
          ].map((stat, index) => (
            <div key={index} className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
              <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 text-center transform hover:scale-110 transition-all duration-300">
                <div className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform duration-300`}>
                  <stat.icon size={32} className="text-white" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-slate-400 font-medium">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.1; }
          50% { transform: translateY(-10px) rotate(180deg); opacity: 0.3; }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%) skewX(-12deg); }
          100% { transform: translateX(200%) skewX(-12deg); }
        }
        .animate-float {
          animation: float 5s ease-in-out infinite;
        }
        .animate-twinkle {
          animation: twinkle 2s ease-in-out infinite;
        }
        .animate-shimmer {
          animation: shimmer 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};