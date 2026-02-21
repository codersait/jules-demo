import React from 'react';

interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Sarah Jenkins',
    role: 'Founder at TechStart',
    quote: 'Sait transformed our MVP into a polished product in weeks. His expertise in React Native is unmatched.',
  },
  {
    name: 'David Chen',
    role: 'Senior Developer',
    quote: 'Learning from Sait was a game-changer. He breaks down complex concepts into simple, actionable steps.',
  },
  {
    name: 'Emily Davis',
    role: 'Product Manager',
    quote: 'The AI integration Sait implemented added immense value to our user experience.',
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="testimonials">
      <h2>What People Say</h2>
      <div className="testimonial-grid">
        {testimonials.map((t) => (
          <div key={t.name} className="testimonial-card">
            <blockquote>"{t.quote}"</blockquote>
            <p className="author">- {t.name}, {t.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
