import React from 'react';

interface Skill {
  name: string;
  category: 'Frontend' | 'Mobile' | 'AI' | 'Other';
}

const skills: Skill[] = [
  { name: 'React', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'Expo', category: 'Mobile' },
  { name: 'React Native', category: 'Mobile' },
  { name: 'AI Integration', category: 'AI' },
  { name: 'Vite', category: 'Frontend' },
  { name: 'Bun', category: 'Other' },
  { name: 'Plain CSS', category: 'Frontend' }
];

const Skills: React.FC = () => {
  return (
    <section className="skills-section">
      <h2>Tech Stack</h2>
      <div className="skills-grid">
        {skills.map((skill) => (
          <div key={skill.name} className="skill-card">
            <h3>{skill.name}</h3>
            <p className="skill-category">{skill.category}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
