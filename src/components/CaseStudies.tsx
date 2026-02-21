import React from 'react';

interface CaseStudy {
  title: string;
  description: string;
  tech: string[];
  link: string;
}

const caseStudies: CaseStudy[] = [
  {
    title: 'AI-Powered Health Assistant',
    description: 'A mobile app built with React Native and Expo that uses AI to provide personalized health insights.',
    tech: ['React Native', 'Expo', 'TensorFlow.js'],
    link: '#',
  },
  {
    title: 'E-commerce Dashboard',
    description: 'A high-performance dashboard for managing online stores, featuring real-time analytics.',
    tech: ['React', 'TypeScript', 'Vite'],
    link: '#',
  },
  {
    title: 'Developer Mentorship Platform',
    description: 'A web platform connecting junior developers with experienced mentors.',
    tech: ['Next.js', 'PostgreSQL', 'Tailwind'],
    link: '#',
  },
];

const CaseStudies: React.FC = () => {
  return (
    <section className="case-studies">
      <h2>Case Studies</h2>
      <div className="studies-grid">
        {caseStudies.map((study) => (
          <div key={study.title} className="study-card">
            <h3>{study.title}</h3>
            <p>{study.description}</p>
            <div className="tech-tags">
              {study.tech.map((t) => (
                <span key={t} className="tech-tag">{t}</span>
              ))}
            </div>
            <a href={study.link} className="btn btn-secondary">View Project</a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CaseStudies;
