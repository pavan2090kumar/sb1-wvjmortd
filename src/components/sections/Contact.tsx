import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, MessageCircle, Send, Heart, Zap } from 'lucide-react';

export const Contact: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState<string | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const contactInfo = [
    {
      icon: Phone,
      label: 'Phone',
      value: '9380365439',
      link: 'tel:+919380365439',
      color: 'from-green-500 to-emerald-600',
      description: 'Call me anytime'
    },
    {
      icon: Mail,
      label: 'Primary Email',
      value: 'pavan1ga22ai032@gmail.com',
      link: 'mailto:pavan1ga22ai032@gmail.com',
      color: 'from-red-500 to-rose-600',
      description: 'Drop me a line'
    },
    {
      icon: Mail,
      label: 'Academic Email',
      value: '1ga22ai032@gat.ac.in',
      link: 'mailto:1ga22ai032@gat.ac.in',
      color: 'from-blue-500 to-indigo-600',
      description: 'Academic inquiries'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/Pavan94661222',
      link: 'https://github.com/Pavan94661222',
      color: 'from-gray-700 to-gray-900',
      description: 'Check out my code'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      link: 'https://linkedin.com/in/pavan-kumar-r-6a4785254',
      color: 'from-blue-600 to-blue-800',
      description: 'Professional network'
    }
  ];

  const address = {
    line1: '#21 26 Main Road, Near Bharath Gas',
    line2: 'Kurubarahalli, MahaLakshmi',
    line3: 'Bengaluru - 560086, Karnataka'
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-600/10 rounded-full blur-3xl animate-pulse"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
            transition: 'all 0.3s ease-out'
          }}
        ></div>
        
        {/* Floating Elements */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/10 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          ></div>
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="relative inline-block mb-8">
            <div className="absolute -inset-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full opacity-75 blur-2xl animate-pulse"></div>
            <div className="relative w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center transform rotate-12 hover:rotate-0 transition-all duration-700">
              <MessageCircle size={48} className="text-white" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-full animate-shimmer"></div>
            </div>
          </div>
          
          <h2 className="text-5xl lg:text-7xl font-black text-white mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Let's Connect
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
              & Collaborate
            </span>
          </h2>
          
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Ready to discuss opportunities in AI/ML and software development? Let's build something amazing together!
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 items-start">
          
          {/* Contact Information */}
          <div className="lg:col-span-2">
            <div className="grid md:grid-cols-2 gap-6">
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  className="group relative"
                  onMouseEnter={() => setIsHovered(item.label)}
                  onMouseLeave={() => setIsHovered(null)}
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
                  
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block bg-slate-800/80 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50 hover:border-purple-500/50 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2"
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`flex-shrink-0 w-16 h-16 bg-gradient-to-r ${item.color} rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-300`}>
                        <item.icon size={24} className="text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-400 font-medium mb-1">{item.label}</p>
                        <p className="text-white font-bold text-lg truncate group-hover:text-purple-300 transition-colors duration-300 mb-2">
                          {item.value}
                        </p>
                        <p className="text-slate-500 text-sm">{item.description}</p>
                      </div>
                    </div>
                    
                    {/* Hover Effect */}
                    {isHovered === item.label && (
                      <div className="absolute top-2 right-2">
                        <Send size={16} className="text-purple-400 animate-bounce" />
                      </div>
                    )}
                    
                    {/* Bottom Accent */}
                    <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b-3xl`}></div>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Address & Additional Info */}
          <div className="space-y-8">
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
              <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50 hover:border-emerald-500/50 transition-all duration-500">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                    <MapPin size={20} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Address</h3>
                </div>
                <div className="text-slate-300 space-y-1 leading-relaxed">
                  <p>{address.line1}</p>
                  <p>{address.line2}</p>
                  <p className="font-semibold text-emerald-400">{address.line3}</p>
                </div>
              </div>
            </div>

            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
              <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-3xl p-6 border border-slate-700/50 hover:border-purple-500/50 transition-all duration-500">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Zap className="mr-2 text-yellow-400" size={20} />
                  Current Status
                </h3>
                <div className="space-y-3 text-slate-300">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">🎓</span>
                    <span>Final Year B.E. Student</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">🤖</span>
                    <span>AI/ML Engineer</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">💼</span>
                    <span className="text-green-400 font-semibold">Open to Opportunities</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">🌟</span>
                    <span className="text-yellow-400 font-bold">9.7 CGPA</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-red-600 rounded-3xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
              <div className="relative bg-gradient-to-br from-pink-500/10 to-red-600/10 rounded-3xl p-6 border border-pink-400/30 hover:border-pink-400/50 transition-all duration-500">
                <div className="text-center">
                  <Heart className="mx-auto mb-4 text-pink-400" size={32} />
                  <p className="text-slate-300 italic leading-relaxed">
                    "Passionate about building intelligent systems that solve real-world problems through 
                    <span className="text-pink-400 font-semibold"> AI and Machine Learning</span>."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="inline-flex flex-col sm:flex-row gap-6">
            <a
              href="mailto:pavan1ga22ai032@gmail.com"
              className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              <span className="relative z-10 flex items-center">
                <Mail size={24} className="mr-3" />
                Send Email
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </a>
            
            <a
              href="https://linkedin.com/in/pavan-kumar-r-6a4785254"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden bg-slate-800/80 backdrop-blur-xl border-2 border-purple-500/50 text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl transform hover:scale-105 transition-all duration-300 hover:border-purple-400"
            >
              <span className="relative z-10 flex items-center">
                <Linkedin size={24} className="mr-3" />
                Connect on LinkedIn
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%) skewX(-12deg); }
          100% { transform: translateX(200%) skewX(-12deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-shimmer {
          animation: shimmer 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};