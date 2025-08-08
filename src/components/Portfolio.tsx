import React from 'react';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { Education } from './sections/Education';
import { Projects } from './sections/Projects';
import { Certifications } from './sections/Certifications';
import { Achievements } from './sections/Achievements';
import { Skills } from './sections/Skills';
import { Contact } from './sections/Contact';

export const Portfolio: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Header />
      <Hero />
      <Education />
      <Skills />
      <Projects />
      <Certifications />
      <Achievements />
      <Contact />
    </div>
  );
};