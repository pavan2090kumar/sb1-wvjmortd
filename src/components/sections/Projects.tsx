import React, { useState, useRef } from 'react';
import { FolderOpen, ExternalLink, Upload, Plus, X, Code, Zap, Star, Github } from 'lucide-react';
import { useData } from '../../context/DataContext';

interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  link?: string;
  image?: string;
}

export const Projects: React.FC = () => {
  const { data, updateData } = useData();
  const [showAddProject, setShowAddProject] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [newProject, setNewProject] = useState<Omit<Project, 'id'>>({
    title: '',
    description: '',
    techStack: [],
    link: '',
    image: ''
  });
  const newProjectImageRef = useRef<HTMLInputElement>(null);

  const defaultProjects: Project[] = [
    {
      id: '1',
      title: 'Audio-Spectrogram Based Depression Detection using Quantum and Nature-Inspired Algorithms',
      description: 'Developed a quantum-classical hybrid pipeline combining CNN-based feature extraction, PCA for dimensionality reduction, and QSVM classification optimized using a custom Leaf-in-Wind nature-inspired algorithm.',
      techStack: ['Python', 'OpenCV', 'PyTorch', 'Qiskit', 'PCA', 'QSVM'],
      link: 'https://colab.research.google.com/drive/1MkysLR6Vcvk18BKDL4itZuVQS6G7niFi?usp=sharing'
    },
    {
      id: '2',
      title: 'Enigma – AI-Powered Stock Insight Engine',
      description: 'Built a full-stack AI solution integrating LSTM, GRU, and Boosting models for stock price prediction. Won 1st place at ENIGMA Hackathon among 93 teams.',
      techStack: ['Python', 'TypeScript', 'LSTM', 'GRU', 'Finhub API'],
      link: 'https://github.com/johnanishg28/18InnvoCoders'
    },
    {
      id: '3',
      title: 'QuantumX-25 – NewsSense: "Why Is My Nifty Down?"',
      description: 'Extended ENIGMA-winning architecture to build a real-time explainable dashboard for stocks, ETFs, and mutual funds using React and Python-based AI modules.',
      techStack: ['React', 'Python', 'SQLite', 'Alpha Vantage API', 'LLMs'],
      link: 'https://stupendous-bombolone-3c2e03.netlify.app'
    },
    {
      id: '4',
      title: 'DrowsyAIGuard',
      description: 'Developed a mobile-optimized driver drowsiness detection system using Python, React, TensorFlow Lite, MediaPipe mesh, and CNN architecture.',
      techStack: ['Python', 'React', 'TensorFlow Lite', 'MediaPipe', 'CNN'],
      link: 'https://bespoke-basbousa-a77b89.netlify.app/'
    }
  ];

  const projects = data.customProjects ? [...defaultProjects, ...data.customProjects] : defaultProjects;

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>, projectId: string) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        const updatedProjectImages = {
          ...data.projectImages,
          [projectId]: imageUrl
        };
        updateData({ projectImages: updatedProjectImages });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNewProjectImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        setNewProject({ ...newProject, image: imageUrl });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProject = () => {
    if (newProject.title && newProject.description) {
      const project: Project = {
        ...newProject,
        id: Date.now().toString(),
        techStack: newProject.techStack.length > 0 ? newProject.techStack : []
      };
      
      const customProjects = data.customProjects || [];
      updateData({ customProjects: [...customProjects, project] });
      
      setNewProject({ title: '', description: '', techStack: [], link: '', image: '' });
      setShowAddProject(false);
    }
  };

  const handleTechStackChange = (value: string) => {
    const techArray = value.split(',').map(tech => tech.trim()).filter(tech => tech.length > 0);
    setNewProject({ ...newProject, techStack: techArray });
  };

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="relative inline-block mb-8">
            <div className="absolute -inset-4 bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 rounded-full opacity-75 blur-lg animate-pulse"></div>
            <div className="relative w-20 h-20 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center transform rotate-12 hover:rotate-0 transition-transform duration-500">
              <FolderOpen size={40} className="text-white" />
            </div>
          </div>
          
          <h2 className="text-5xl lg:text-7xl font-black text-white mb-6">
            <span className="bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent">
              Projects &
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          
          <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-8">
            Innovative solutions and real-world applications that showcase cutting-edge technology
          </p>
          
          <button
            onClick={() => setShowAddProject(true)}
            className="group relative overflow-hidden bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            <span className="relative z-10 flex items-center">
              <Plus size={24} className="mr-2" />
              Add Custom Project
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-orange-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
          </button>
        </div>

        {/* Projects Grid with Unique Layouts */}
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`group relative ${index % 3 === 0 ? 'lg:col-span-2' : ''}`}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Glowing Border Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 rounded-3xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
              
              <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-3xl overflow-hidden border border-slate-700/50 hover:border-orange-500/50 transition-all duration-500 transform hover:scale-[1.02] hover:-translate-y-2">
                
                {/* Project Image with Overlay Effects */}
                <div className="relative h-64 bg-gradient-to-br from-orange-900/20 to-red-900/20 overflow-hidden">
                  {(data.projectImages?.[project.id] || project.image) ? (
                    <img
                      src={data.projectImages?.[project.id] || project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-500/20"></div>
                      <FolderOpen size={64} className="text-orange-400 relative z-10" />
                      
                      {/* Animated Code Symbols */}
                      <div className="absolute inset-0 overflow-hidden">
                        {[...Array(6)].map((_, i) => (
                          <div
                            key={i}
                            className="absolute text-orange-300/20 text-2xl animate-float"
                            style={{
                              left: `${20 + (i * 15)}%`,
                              top: `${20 + (i * 10)}%`,
                              animationDelay: `${i * 0.5}s`
                            }}
                          >
                            {['</', '/>', '{}', '[]', '()', '&&'][i]}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Holographic Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-1000"></div>
                  
                  {/* Upload Button */}
                  <button
                    onClick={() => {
                      const input = document.createElement('input');
                      input.type = 'file';
                      input.accept = 'image/*';
                      input.onchange = (e) => handleImageUpload(e as any, project.id);
                      input.click();
                    }}
                    className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-sm hover:bg-slate-800 text-white p-3 rounded-full shadow-2xl transform hover:scale-110 transition-all duration-300 opacity-0 group-hover:opacity-100"
                  >
                    <Upload size={18} />
                  </button>
                  
                  {/* Project Status Badge */}
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center">
                    <Zap size={14} className="mr-1" />
                    Live
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-bold text-white group-hover:text-orange-400 transition-colors duration-300 line-clamp-2 flex-1">
                      {project.title}
                    </h3>
                    {hoveredProject === project.id && (
                      <div className="flex space-x-2 ml-4">
                        <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center animate-bounce">
                          <Star size={16} className="text-white" />
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <p className="text-slate-400 mb-6 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Tech Stack with Animated Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 text-orange-300 text-sm rounded-full hover:scale-110 transform transition-all duration-300 cursor-default"
                        style={{ animationDelay: `${techIndex * 0.1}s` }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {/* Project Link */}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center text-orange-400 hover:text-orange-300 font-bold transition-colors duration-300"
                    >
                      <ExternalLink size={18} className="mr-2 group-hover/link:rotate-45 transition-transform duration-300" />
                      <span className="relative">
                        Explore Project
                        <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-400 to-red-400 group-hover/link:w-full transition-all duration-300"></div>
                      </span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Project Modal */}
        {showAddProject && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="relative max-w-2xl w-full">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 to-red-600 rounded-3xl blur opacity-75"></div>
              <div className="relative bg-slate-900 rounded-3xl p-8 border border-slate-700">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-3xl font-bold text-white">Add New Project</h3>
                  <button
                    onClick={() => setShowAddProject(false)}
                    className="p-2 hover:bg-slate-800 rounded-xl transition-colors duration-300 text-slate-400 hover:text-white"
                  >
                    <X size={24} />
                  </button>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-3">Project Title</label>
                    <input
                      type="text"
                      value={newProject.title}
                      onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-white placeholder-slate-400"
                      placeholder="Enter project title"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-3">Description</label>
                    <textarea
                      value={newProject.description}
                      onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-white placeholder-slate-400"
                      placeholder="Describe your project"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-3">Tech Stack (comma-separated)</label>
                    <input
                      type="text"
                      value={newProject.techStack.join(', ')}
                      onChange={(e) => handleTechStackChange(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-white placeholder-slate-400"
                      placeholder="React, Python, TensorFlow"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-3">Project Link (optional)</label>
                    <input
                      type="url"
                      value={newProject.link}
                      onChange={(e) => setNewProject({ ...newProject, link: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-white placeholder-slate-400"
                      placeholder="https://github.com/..."
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-3">Project Image</label>
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => newProjectImageRef.current?.click()}
                        className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white rounded-xl transition-all duration-300 transform hover:scale-105"
                      >
                        <Upload size={18} className="mr-2" />
                        Upload Image
                      </button>
                      {newProject.image && (
                        <img src={newProject.image} alt="Preview" className="w-16 h-16 object-cover rounded-xl border border-slate-600" />
                      )}
                    </div>
                    <input
                      ref={newProjectImageRef}
                      type="file"
                      accept="image/*"
                      onChange={handleNewProjectImageUpload}
                      className="hidden"
                    />
                  </div>
                </div>
                
                <div className="flex justify-end space-x-4 mt-8">
                  <button
                    onClick={() => setShowAddProject(false)}
                    className="px-6 py-3 border border-slate-600 text-slate-300 rounded-xl hover:bg-slate-800 transition-colors duration-300"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddProject}
                    className="px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl hover:from-orange-700 hover:to-red-700 transition-all duration-300 transform hover:scale-105"
                  >
                    Add Project
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
          50% { transform: translateY(-10px) rotate(180deg); opacity: 0.7; }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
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