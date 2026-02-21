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
import './Design2.css';

const Design2: React.FC = () => {
  return (
    <div className="design-2">
      <div className="terminal-container">
        <header>
          <div className="terminal-header">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
            <span className="title">sait-ibrahim-portfolio</span>
          </div>
          <nav>
            <code>$ cd /home</code>
            <ul>
              <li><a href="#about">./about.md</a></li>
              <li><a href="#projects">./projects.json</a></li>
              <li><a href="#contact">./contact.sh</a></li>
            </ul>
          </nav>
        </header>

        <main>
          <Hero
            title="> Hello, World!"
            subtitle="I build robust applications with React, TypeScript, and AI."
            ctaText="execute(projects)"
            ctaLink="#projects"
            className="hero-terminal"
          />

          <div className="code-block" id="about">
            <PersonalStory />
          </div>

          <div className="code-block" id="skills">
            <Skills />
          </div>

          <div className="code-block" id="projects">
            <CaseStudies />
          </div>

          <div className="code-block" id="training">
            <TrainingOffer />
          </div>

          <div className="code-block" id="testimonials">
            <Testimonials />
          </div>

          <div className="code-block" id="blog">
            <BlogHighlights />
          </div>

          <div className="code-block" id="newsletter">
            <NewsletterSignup />
          </div>

          <div className="code-block" id="contact">
            <ContactForm />
          </div>
        </main>

        <footer>
          <p>Process exited with code 0</p>
        </footer>
      </div>
    </div>
  );
};

export default Design2;
