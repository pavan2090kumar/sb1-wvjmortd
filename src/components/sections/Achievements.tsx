import React, { useRef } from 'react';
import { Trophy, Upload, Medal, Star, Users, Target } from 'lucide-react';
import { useData } from '../../context/DataContext';

export const Achievements: React.FC = () => {
  const { data, updateData } = useData();
  const fileInputRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});

  const achievements = [
    {
      id: 'enigma',
      icon: Trophy,
      title: 'Winner of ENIGMA 2.0 Hackathon',
      description: 'Secured 1st place among 93 teams with AI-powered stock insight engine',
      color: 'from-yellow-500 to-orange-600',
      category: 'Hackathon'
    },
    {
      id: 'mock',
      icon: Medal,
      title: '1st Place - Mock Competition AI Engineer',
      description: 'Outstanding performance in AI Engineering vertical competition',
      color: 'from-blue-500 to-indigo-600',
      category: 'Competition'
    },
    {
      id: 'showcase',
      icon: Star,
      title: '3rd Prize - Open Day Project Showcase',
      description: 'Recognized for innovative project presentation and implementation',
      color: 'from-purple-500 to-pink-600',
      category: 'Academic'
    },
    {
      id: 'placement',
      icon: Target,
      title: 'Outstanding Performer - Placement Training',
      description: 'Received certificate for exceptional performance in college placement program',
      color: 'from-emerald-500 to-teal-600',
      category: 'Training'
    },
    {
      id: 'hackathons',
      icon: Users,
      title: '6+ Hackathon Participations',
      description: 'Consistent engagement in 24-hour innovation challenges',
      color: 'from-red-500 to-rose-600',
      category: 'Events'
    },
    {
      id: 'geeks',
      icon: Trophy,
      title: '5th Rank - GeeksforGeeks Problem Solving',
      description: 'College-level ranking in competitive programming and problem solving',
      color: 'from-green-500 to-emerald-600',
      category: 'Technical'
    }
  ];

  const culturalAchievements = [
    {
      id: 'cultural1',
      title: '1st Prize in Mime Performance',
      description: 'Outstanding performance in inter-college mime competition',
      category: 'Cultural'
    },
    {
      id: 'cultural2',
      title: '1st Prize in Theatre',
      description: 'Exceptional acting and direction in theatrical performances',
      category: 'Cultural'
    },
    {
      id: 'cultural3',
      title: 'Excellence in Anchoring & Debate',
      description: 'Recognized for eloquence in Kannada literature and public speaking',
      category: 'Cultural'
    }
  ];

  const hobbiesAndInterests = [
    { name: 'Acting & Mime', icon: '🎭' },
    { name: 'Creative Writing', icon: '✍️' },
    { name: 'Cooking', icon: '🍳' },
    { name: 'Teaching', icon: '📚' },
    { name: 'Current Affairs', icon: '📰' },
    { name: 'Geopolitics', icon: '🌍' },
    { name: 'Kannada Literature', icon: '📖' },
    { name: 'ISKCON Member', icon: '🕉️' }
  ];

  const languages = [
    { name: 'English', level: 'Professional', progress: 95 },
    { name: 'Kannada', level: 'Native', progress: 100 },
    { name: 'Telugu', level: 'Mother Tongue', progress: 100 },
    { name: 'Hindi', level: 'Limited', progress: 60 }
  ];

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>, achievementId: string) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        const updatedAchievementImages = {
          ...data.achievementImages,
          [achievementId]: imageUrl
        };
        updateData({ achievementImages: updatedAchievementImages });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section id="achievements" className="py-20 bg-white/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl mb-6">
            <Trophy size={32} className="text-white" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Achievements & Recognition
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Awards, competitions, and recognitions across technical and cultural domains
          </p>
        </div>

        {/* Technical Achievements */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Technical Achievements</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/40 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="relative mb-4">
                  <div className={`w-16 h-16 bg-gradient-to-r ${achievement.color} rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <achievement.icon size={28} className="text-white" />
                  </div>
                  
                  {/* Upload button for certificate */}
                  <button
                    onClick={() => fileInputRefs.current[achievement.id]?.click()}
                    className="absolute top-0 right-0 bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-full shadow-lg transform hover:scale-110 transition-all duration-300"
                  >
                    <Upload size={14} />
                  </button>
                  
                  <input
                    ref={(el) => (fileInputRefs.current[achievement.id] = el)}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, achievement.id)}
                    className="hidden"
                  />
                  
                  {/* Display uploaded certificate */}
                  {data.achievementImages?.[achievement.id] && (
                    <div className="mt-2">
                      <img
                        src={data.achievementImages[achievement.id]}
                        alt="Certificate"
                        className="w-full h-24 object-cover rounded-lg border border-gray-200"
                      />
                    </div>
                  )}
                </div>

                <div className="text-center">
                  <span className={`inline-block px-3 py-1 bg-gradient-to-r ${achievement.color} text-white text-xs font-semibold rounded-full mb-3`}>
                    {achievement.category}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {achievement.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {achievement.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cultural Achievements */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Cultural Achievements</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {culturalAchievements.map((achievement) => (
              <div
                key={achievement.id}
                className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-6 border border-pink-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🎭</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {achievement.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {achievement.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hobbies & Interests */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Hobbies & Interests</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {hobbiesAndInterests.map((hobby, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-sm rounded-xl p-4 text-center border border-white/40 hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                <div className="text-3xl mb-2">{hobby.icon}</div>
                <span className="text-sm font-medium text-gray-800">{hobby.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Languages</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {languages.map((language, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/40 hover:shadow-lg transition-all duration-300"
              >
                <div className="text-center">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{language.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">{language.level}</p>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${language.progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};