import React, { useRef, useEffect, useState } from 'react';
import { Upload, MapPin, Phone, Mail, Github, Linkedin, Sparkles, Download, Eye } from 'lucide-react';
import { useData } from '../../context/DataContext';

export const Hero: React.FC = () => {
  const { data, updateData } = useData();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleProfilePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        updateData({ profilePhoto: imageUrl });
      };
      reader.readAsDataURL(file);
    }
  };

  const contactInfo = [
    { icon: Phone, text: '9380365439', link: 'tel:+919380365439', color: 'from-emerald-400 to-teal-500' },
    { icon: Mail, text: 'pavan1ga22ai032@gmail.com', link: 'mailto:pavan1ga22ai032@gmail.com', color: 'from-red-400 to-pink-500' },
    { icon: Github, text: 'github.com/Pavan94661222', link: 'https://github.com/Pavan94661222', color: 'from-gray-600 to-gray-800' },
    { icon: Linkedin, text: 'LinkedIn Profile', link: 'https://linkedin.com/in/pavan-kumar-r-6a4785254', color: 'from-blue-500 to-indigo-600' },
    { icon: MapPin, text: 'Bengaluru, Karnataka', link: null, color: 'from-purple-500 to-violet-600' }
  ];

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
        <div 
          className="absolute w-96 h-96 bg-gradient-to-r from-blue-400/20 to-purple-600/20 rounded-full blur-3xl animate-pulse"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
            transition: 'all 0.3s ease-out'
          }}
        ></div>
        
        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          ></div>
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[calc(100vh-5rem)]">
          
          {/* Profile Section with Holographic Effect */}
          <div className="flex flex-col items-center lg:items-start space-y-8">
            <div 
              className="relative group cursor-pointer"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* Holographic Ring */}
              <div className="absolute -inset-4 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 rounded-full opacity-75 group-hover:opacity-100 animate-spin-slow blur-lg"></div>
              <div className="absolute -inset-2 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 rounded-full opacity-75 group-hover:opacity-100 animate-spin-reverse blur-md"></div>
              
              {/* Profile Image Container */}
              <div className="relative w-64 h-64 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 p-2 shadow-2xl transform group-hover:scale-110 transition-all duration-500">
                <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden relative">
                  {data.profilePhoto ? (
                    <img
                      src={data.profilePhoto}
                      alt="Pavan Kumar R"
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-full flex items-center justify-center">
                      <span className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">PK</span>
                    </div>
                  )}
                  
                  {/* Holographic Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-1000"></div>
                </div>
              </div>
              
              {/* Upload Button with Glow Effect */}
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-4 right-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white p-4 rounded-full shadow-2xl transform hover:scale-125 transition-all duration-300 group-hover:animate-bounce"
              >
                <Upload size={24} />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-lg opacity-50 animate-pulse"></div>
              </button>
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleProfilePhotoUpload}
                className="hidden"
              />
            </div>

            {/* Floating Contact Cards */}
            <div className="space-y-4 w-full max-w-md">
              {contactInfo.map((item, index) => (
                <div 
                  key={index} 
                  className="group relative"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                  <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl p-4 border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105">
                    <div className="flex items-center space-x-4">
                      <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-r ${item.color} rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300`}>
                        <item.icon size={20} className="text-white" />
                      </div>
                      {item.link ? (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-300 hover:text-white transition-colors duration-300 text-sm flex-1 truncate"
                        >
                          {item.text}
                        </a>
                      ) : (
                        <span className="text-slate-300 text-sm flex-1 truncate">{item.text}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Content Section with Typewriter Effect */}
          <div className="space-y-8 text-white">
            <div className="space-y-6">
              <div className="relative">
                <h1 className="text-6xl lg:text-8xl font-black leading-tight">
                  <span className="relative inline-block">
                    <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent animate-gradient-x">
                      Pavan
                    </span>
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 blur-lg opacity-30 animate-pulse"></div>
                  </span>
                  <br />
                  <span className="relative inline-block">
                    <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient-x">
                      Kumar R
                    </span>
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 blur-lg opacity-30 animate-pulse"></div>
                  </span>
                </h1>
              </div>
              
              <div className="relative">
                <h2 className="text-3xl lg:text-4xl font-bold text-slate-300 mb-4">
                  <span className="inline-flex items-center">
                    <Sparkles className="mr-3 text-yellow-400 animate-spin-slow" size={32} />
                    AI/ML Engineer
                  </span>
                </h2>
                <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
              </div>
              
              <p className="text-xl text-slate-400 leading-relaxed max-w-2xl">
                Passionate about building <span className="text-purple-400 font-semibold">scalable, data-driven solutions</span> 
                that address real-world challenges. Specializing in <span className="text-pink-400 font-semibold">artificial intelligence</span>, 
                <span className="text-blue-400 font-semibold"> machine learning</span>, and innovative software development.
              </p>
            </div>

            {/* Glowing Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'CGPA', value: '9.7', icon: '🎓' },
                { label: 'Projects', value: '15+', icon: '🚀' },
                { label: 'Hackathons', value: '6+', icon: '🏆' },
                { label: 'Certifications', value: '10+', icon: '📜' }
              ].map((stat, index) => (
                <div key={index} className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
                  <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-xl p-4 border border-slate-700/50 text-center transform hover:scale-110 transition-all duration-300">
                    <div className="text-2xl mb-1">{stat.icon}</div>
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-slate-400">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons with Magnetic Effect */}
            <div className="flex flex-col sm:flex-row gap-6">
              <button className="group relative overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl transform hover:scale-105 transition-all duration-300">
                <span className="relative z-10 flex items-center justify-center">
                  <Eye className="mr-2" size={20} />
                  View Projects
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </button>
              
              <button className="group relative overflow-hidden bg-slate-800/80 backdrop-blur-xl border-2 border-purple-500/50 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl transform hover:scale-105 transition-all duration-300 hover:border-purple-400">
                <span className="relative z-10 flex items-center justify-center">
                  <Download className="mr-2" size={20} />
                  Download CV
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        .animate-spin-reverse {
          animation: spin-reverse 6s linear infinite;
        }
        .animate-gradient-x {
          background-size: 400% 400%;
          animation: gradient-x 3s ease infinite;
        }
      `}</style>
    </section>
  );
};