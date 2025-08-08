import React from 'react';
import { Code2, Database, Brain, Globe, PenTool as Tool, Cpu } from 'lucide-react';

export const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code2,
      skills: ['C', 'Java', 'Python', 'JavaScript'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'AI/ML Technologies',
      icon: Brain,
      skills: ['Machine Learning', 'Deep Learning', 'Image Analytics', 'NLP', 'Gen-AI', 'LLM'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Frameworks & Libraries',
      icon: Tool,
      skills: ['React', 'Express', 'Node.js', 'Flask', 'Django', 'TensorFlow', 'PyTorch', 'Keras', 'Scikit-learn'],
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      title: 'Data Science',
      icon: Database,
      skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Plotly', 'Tableau'],
      color: 'from-orange-500 to-orange-600'
    },
    {
      title: 'Web Technologies',
      icon: Globe,
      skills: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'MySQL', 'FastAPI', 'Streamlit', 'Gradio'],
      color: 'from-teal-500 to-teal-600'
    },
    {
      title: 'Tools & Platforms',
      icon: Cpu,
      skills: ['Git', 'GitHub', 'Docker', 'Google Colab', 'Netlify', 'Jupyter Notebook', 'VSCode'],
      color: 'from-indigo-500 to-indigo-600'
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl mb-6">
            <Brain size={32} className="text-white" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Technical Skills
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive expertise across AI/ML, web development, and data science
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/40 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              <div className="flex items-center mb-6">
                <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300`}>
                  <category.icon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="inline-block px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm rounded-lg transition-colors duration-300 hover:scale-105 transform"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};