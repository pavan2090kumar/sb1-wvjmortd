import React, { useState, useRef } from 'react';
import { Award, Upload, Plus, X, ChevronLeft, ChevronRight, Sparkles, Medal, Trophy } from 'lucide-react';
import { useData } from '../../context/DataContext';

interface Certificate {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  image?: string;
}

export const Certifications: React.FC = () => {
  const { data, updateData } = useData();
  const [showAddCertificate, setShowAddCertificate] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [newCertificate, setNewCertificate] = useState<Omit<Certificate, 'id'>>({
    title: '',
    organization: '',
    date: '',
    description: '',
    image: ''
  });
  const newCertImageRef = useRef<HTMLInputElement>(null);

  const defaultCertificates: Certificate[] = [
    {
      id: '1',
      title: 'Python Full Stack Development using React.js',
      organization: 'Workshop Certificate',
      date: '2024',
      description: 'Comprehensive workshop covering full-stack development with Python and React.js'
    },
    {
      id: '2',
      title: 'Virtual Internship - Python & ML',
      organization: 'YBI Foundation',
      date: 'June 2024',
      description: 'Virtual internship focused on Python programming and Machine Learning fundamentals'
    },
    {
      id: '3',
      title: 'Machine Learning Certification',
      organization: 'Infosys Springboard',
      date: '2024',
      description: 'Achievement certificate in Machine Learning and Data Analytics'
    },
    {
      id: '4',
      title: 'AI & Python Certification',
      organization: 'Great Learning',
      date: '2024',
      description: 'Comprehensive certification covering AI concepts and Python implementation'
    }
  ];

  const certificates = data.customCertificates ? [...defaultCertificates, ...data.customCertificates] : defaultCertificates;

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>, certificateId: string) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        const updatedCertImages = {
          ...data.certificateImages,
          [certificateId]: imageUrl
        };
        updateData({ certificateImages: updatedCertImages });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNewCertImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        setNewCertificate({ ...newCertificate, image: imageUrl });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddCertificate = () => {
    if (newCertificate.title && newCertificate.organization) {
      const certificate: Certificate = {
        ...newCertificate,
        id: Date.now().toString()
      };
      
      const customCertificates = data.customCertificates || [];
      updateData({ customCertificates: [...customCertificates, certificate] });
      
      setNewCertificate({ title: '', organization: '', date: '', description: '', image: '' });
      setShowAddCertificate(false);
    }
  };

  const nextSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentIndex((prev) => (prev + 1) % certificates.length);
      setTimeout(() => setIsAnimating(false), 600);
    }
  };

  const prevSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentIndex((prev) => (prev - 1 + certificates.length) % certificates.length);
      setTimeout(() => setIsAnimating(false), 600);
    }
  };

  const getVisibleCertificates = () => {
    const visible = [];
    for (let i = 0; i < Math.min(3, certificates.length); i++) {
      const index = (currentIndex + i) % certificates.length;
      visible.push({ ...certificates[index], position: i });
    }
    return visible;
  };

  return (
    <section id="certifications" className="py-20 bg-gradient-to-br from-slate-900 via-yellow-900/10 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-10 right-20 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Floating Award Icons */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute text-yellow-400/10 animate-float"
            style={{
              left: `${10 + (i * 12)}%`,
              top: `${20 + (i * 8)}%`,
              animationDelay: `${i * 0.8}s`,
              fontSize: `${20 + Math.random() * 20}px`
            }}
          >
            {[Trophy, Medal, Award, Sparkles][i % 4]({ size: 24 })}
          </div>
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="relative inline-block mb-8">
            <div className="absolute -inset-6 bg-gradient-to-r from-yellow-600 via-orange-600 to-red-600 rounded-full opacity-75 blur-2xl animate-pulse"></div>
            <div className="relative w-24 h-24 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-3xl flex items-center justify-center transform rotate-12 hover:rotate-0 transition-all duration-700">
              <Award size={48} className="text-white" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-full animate-shimmer"></div>
            </div>
          </div>
          
          <h2 className="text-5xl lg:text-7xl font-black text-white mb-6">
            <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
              Certifications
            </span>
            <br />
            <span className="bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent">
              & Achievements
            </span>
          </h2>
          
          <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-8">
            Professional certifications and continuous learning achievements that validate expertise
          </p>
          
          <button
            onClick={() => setShowAddCertificate(true)}
            className="group relative overflow-hidden bg-gradient-to-r from-yellow-600 to-orange-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            <span className="relative z-10 flex items-center">
              <Plus size={24} className="mr-2" />
              Add Certificate
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-yellow-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
          </button>
        </div>

        {/* 3D Holographic Carousel */}
        <div className="relative max-w-7xl mx-auto">
          <div className="flex items-center justify-center min-h-[500px] perspective-1000">
            <div className="relative w-full flex items-center justify-center space-x-8">
              {getVisibleCertificates().map((cert, index) => {
                const isCenter = index === 1;
                const isLeft = index === 0;
                const isRight = index === 2;
                
                return (
                  <div
                    key={cert.id}
                    className={`relative transition-all duration-700 transform-gpu ${
                      isCenter 
                        ? 'scale-110 z-30 rotate-0 opacity-100' 
                        : isLeft 
                          ? 'scale-90 z-20 -rotate-y-45 opacity-70 -translate-x-8' 
                          : 'scale-90 z-20 rotate-y-45 opacity-70 translate-x-8'
                    } ${isAnimating ? 'transition-transform duration-600' : ''}`}
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: `
                        ${isCenter ? 'scale(1.1) rotateY(0deg) translateZ(50px)' : ''}
                        ${isLeft ? 'scale(0.9) rotateY(-45deg) translateX(-50px) translateZ(-50px)' : ''}
                        ${isRight ? 'scale(0.9) rotateY(45deg) translateX(50px) translateZ(-50px)' : ''}
                      `
                    }}
                  >
                    {/* Holographic Glow Effect */}
                    <div className="absolute -inset-4 bg-gradient-to-r from-yellow-600 via-orange-600 to-red-600 rounded-3xl opacity-50 blur-xl animate-pulse"></div>
                    
                    <div className="relative bg-slate-800/90 backdrop-blur-xl rounded-3xl p-8 border border-slate-700/50 w-96 h-[450px] flex flex-col shadow-2xl">
                      {/* Certificate Image with Holographic Effect */}
                      <div className="relative h-48 bg-gradient-to-br from-yellow-900/20 to-orange-900/20 rounded-2xl mb-6 overflow-hidden group">
                        {(data.certificateImages?.[cert.id] || cert.image) ? (
                          <img
                            src={data.certificateImages?.[cert.id] || cert.image}
                            alt={cert.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 to-orange-500/20"></div>
                            <Award size={64} className="text-yellow-400 relative z-10" />
                            
                            {/* Animated Sparkles */}
                            <div className="absolute inset-0 overflow-hidden">
                              {[...Array(5)].map((_, i) => (
                                <Sparkles
                                  key={i}
                                  size={16}
                                  className="absolute text-yellow-300/30 animate-twinkle"
                                  style={{
                                    left: `${20 + (i * 15)}%`,
                                    top: `${20 + (i * 15)}%`,
                                    animationDelay: `${i * 0.3}s`
                                  }}
                                />
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {/* Holographic Scan Line */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-1000"></div>
                        
                        {/* Upload Button */}
                        <button
                          onClick={() => {
                            const input = document.createElement('input');
                            input.type = 'file';
                            input.accept = 'image/*';
                            input.onchange = (e) => handleImageUpload(e as any, cert.id);
                            input.click();
                          }}
                          className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-sm hover:bg-slate-800 text-white p-2 rounded-full shadow-xl transform hover:scale-110 transition-all duration-300 opacity-0 group-hover:opacity-100"
                        >
                          <Upload size={16} />
                        </button>
                      </div>

                      {/* Certificate Details */}
                      <div className="flex-1 flex flex-col">
                        <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-yellow-400 transition-colors duration-300">
                          {cert.title}
                        </h3>
                        <p className="text-orange-400 font-bold mb-2 text-lg">
                          {cert.organization}
                        </p>
                        <p className="text-slate-400 text-sm mb-4 font-medium">
                          {cert.date}
                        </p>
                        <p className="text-slate-300 text-sm line-clamp-3 flex-1">
                          {cert.description}
                        </p>
                        
                        {/* Certificate Badge */}
                        <div className="mt-4 flex justify-center">
                          <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center">
                            <Medal size={16} className="mr-2" />
                            Certified
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation Controls */}
          <button
            onClick={prevSlide}
            disabled={isAnimating}
            className="absolute left-8 top-1/2 transform -translate-y-1/2 bg-slate-800/80 backdrop-blur-sm hover:bg-slate-700 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={28} />
          </button>
          <button
            onClick={nextSlide}
            disabled={isAnimating}
            className="absolute right-8 top-1/2 transform -translate-y-1/2 bg-slate-800/80 backdrop-blur-sm hover:bg-slate-700 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRight size={28} />
          </button>

          {/* Progress Indicators */}
          <div className="flex justify-center mt-12 space-x-3">
            {certificates.map((_, index) => (
              <button
                key={index}
                onClick={() => !isAnimating && setCurrentIndex(index)}
                className={`relative overflow-hidden transition-all duration-300 ${
                  index === currentIndex 
                    ? 'w-12 h-4 bg-gradient-to-r from-yellow-500 to-orange-500' 
                    : 'w-4 h-4 bg-slate-600 hover:bg-slate-500'
                } rounded-full`}
              >
                {index === currentIndex && (
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-yellow-500 animate-pulse"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Add Certificate Modal */}
        {showAddCertificate && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="relative max-w-2xl w-full">
              <div className="absolute -inset-1 bg-gradient-to-r from-yellow-600 to-orange-600 rounded-3xl blur opacity-75"></div>
              <div className="relative bg-slate-900 rounded-3xl p-8 border border-slate-700 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-3xl font-bold text-white">Add New Certificate</h3>
                  <button
                    onClick={() => setShowAddCertificate(false)}
                    className="p-2 hover:bg-slate-800 rounded-xl transition-colors duration-300 text-slate-400 hover:text-white"
                  >
                    <X size={24} />
                  </button>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-3">Certificate Title</label>
                    <input
                      type="text"
                      value={newCertificate.title}
                      onChange={(e) => setNewCertificate({ ...newCertificate, title: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-white placeholder-slate-400"
                      placeholder="Enter certificate title"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-3">Issuing Organization</label>
                    <input
                      type="text"
                      value={newCertificate.organization}
                      onChange={(e) => setNewCertificate({ ...newCertificate, organization: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-white placeholder-slate-400"
                      placeholder="Enter issuing organization"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-3">Date</label>
                    <input
                      type="text"
                      value={newCertificate.date}
                      onChange={(e) => setNewCertificate({ ...newCertificate, date: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-white placeholder-slate-400"
                      placeholder="e.g., June 2024"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-3">Description</label>
                    <textarea
                      value={newCertificate.description}
                      onChange={(e) => setNewCertificate({ ...newCertificate, description: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-white placeholder-slate-400"
                      placeholder="Describe the certificate"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-3">Certificate Image</label>
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => newCertImageRef.current?.click()}
                        className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white rounded-xl transition-all duration-300 transform hover:scale-105"
                      >
                        <Upload size={18} className="mr-2" />
                        Upload Certificate
                      </button>
                      {newCertificate.image && (
                        <img src={newCertificate.image} alt="Preview" className="w-16 h-16 object-cover rounded-xl border border-slate-600" />
                      )}
                    </div>
                    <input
                      ref={newCertImageRef}
                      type="file"
                      accept="image/*"
                      onChange={handleNewCertImageUpload}
                      className="hidden"
                    />
                  </div>
                </div>
                
                <div className="flex justify-end space-x-4 mt-8">
                  <button
                    onClick={() => setShowAddCertificate(false)}
                    className="px-6 py-3 border border-slate-600 text-slate-300 rounded-xl hover:bg-slate-800 transition-colors duration-300"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddCertificate}
                    className="px-6 py-3 bg-gradient-to-r from-yellow-600 to-orange-600 text-white rounded-xl hover:from-yellow-700 hover:to-orange-700 transition-all duration-300 transform hover:scale-105"
                  >
                    Add Certificate
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.1; }
          50% { transform: translateY(-15px) rotate(180deg); opacity: 0.3; }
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
          animation: float 6s ease-in-out infinite;
        }
        .animate-twinkle {
          animation: twinkle 2s ease-in-out infinite;
        }
        .animate-shimmer {
          animation: shimmer 2s ease-in-out infinite;
        }
        .perspective-1000 {
          perspective: 1000px;
        }
        .rotate-y-45 {
          transform: rotateY(45deg);
        }
        .-rotate-y-45 {
          transform: rotateY(-45deg);
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};