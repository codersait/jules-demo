import React from 'react';
import Hero from '../components/Hero';
import PersonalStory from '../components/PersonalStory';
import Skills from '../components/Skills';
import CaseStudies from '../components/CaseStudies';
import TrainingOffer from '../components/TrainingOffer';
import BlogHighlights from '../components/BlogHighlights';
import Testimonials from '../components/Testimonials';
import NewsletterSignup from '../components/NewsletterSignup';
import ContactForm from '../components/ContactForm';
import './Design3.css';

const Design3: React.FC = () => {
  return (
    <div className="design-3">
      <div className="ai-overlay"></div>
      <header className="glass-header">
        <div className="logo-ai">Sait.AI</div>
        <nav>
          <a href="#vision">Vision</a>
          <a href="#technology">Technology</a>
          <a href="#connect">Connect</a>
        </nav>
      </header>

      <main>
        <Hero
          title="Architecting the Future"
          subtitle="Merging human creativity with artificial intelligence. I build next-gen interfaces."
          ctaText="Explore the Matrix"
          ctaLink="#explore"
          className="hero-ai"
        />

        <div className="ai-section glow-effect" id="vision">
          <PersonalStory />
        </div>

        <div className="ai-section" id="technology">
          <Skills />
        </div>

        <div className="ai-section" id="explore">
          <CaseStudies />
        </div>

        <div className="ai-section" id="training">
          <TrainingOffer />
        </div>

        <div className="ai-section" id="testimonials">
          <Testimonials />
        </div>

        <div className="ai-section" id="blog">
          <BlogHighlights />
        </div>

        <div className="ai-section" id="newsletter">
          <NewsletterSignup />
        </div>

        <div className="ai-section" id="connect">
          <ContactForm />
        </div>
      </main>

      <footer>
        <p>Powered by Neural Networks & React</p>
      </footer>
    </div>
  );
};

export default Design3;
