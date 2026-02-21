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
import './Design1.css';

const Design1: React.FC = () => {
  return (
    <div className="design-1">
      <header className="header">
        <div className="logo">SI</div>
        <nav>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#mentorship">Mentorship</a>
          <a href="#contact" className="btn-nav">Let's Talk</a>
        </nav>
      </header>

      <main>
        <Hero
          title="Building the Future with React & AI"
          subtitle="Sait Ibrahim - Frontend & React Native Developer. I help startups ship faster and mentor developers to reach their potential."
          ctaText="View My Work"
          ctaLink="#projects"
          secondaryCtaText="Book a Call"
          secondaryCtaLink="#contact"
          className="hero-modern"
        />

        <div id="about">
          <PersonalStory />
        </div>
        <div id="services">
          <Skills />
        </div>
        <div id="projects">
          <CaseStudies />
        </div>
        <div id="mentorship">
          <TrainingOffer />
        </div>
        <div id="testimonials">
          <Testimonials />
        </div>
        <div id="blog">
          <BlogHighlights />
        </div>
        <div id="newsletter">
          <NewsletterSignup />
        </div>
        <div id="contact">
          <ContactForm />
        </div>
      </main>

      <footer>
        <p>&copy; 2023 Sait Ibrahim. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Design1;
