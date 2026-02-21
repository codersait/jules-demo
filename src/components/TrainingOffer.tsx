import React from 'react';

const TrainingOffer: React.FC = () => {
  return (
    <section className="training-offer">
      <h2>Mentorship & Training</h2>
      <div className="offer-content">
        <h3>Master React & React Native</h3>
        <p>
          I offer comprehensive training programs designed to take developers from zero to production-ready professionals.
          Learn best practices, modern architecture, and how to build scalable applications.
        </p>
        <ul className="offer-features">
          <li>1-on-1 Code Reviews</li>
          <li>Real-world Project Experience</li>
          <li>Career Guidance & Interview Prep</li>
          <li>AI Integration Workshops</li>
        </ul>
        <a href="#contact" className="btn btn-primary">Start Mentorship</a>
      </div>
    </section>
  );
};

export default TrainingOffer;
