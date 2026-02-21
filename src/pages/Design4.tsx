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
import './Design4.css';

const Design4: React.FC = () => {
  return (
    <div className="design-4">
      <header className="edu-header">
        <div className="logo-edu">Sait Ibrahim / Mentor</div>
        <nav>
          <a href="#courses">Courses</a>
          <a href="#mentorship">1-on-1 Mentorship</a>
          <a href="#resources">Free Resources</a>
          <a href="#contact" className="btn-edu-nav">Start Learning</a>
        </nav>
      </header>

      <main>
        <div className="edu-hero-container">
          <Hero
            title="Master React Native & AI Development"
            subtitle="Stop struggling with tutorials. Get personalized guidance and build production-ready apps with confidence."
            ctaText="View Training Programs"
            ctaLink="#training"
            secondaryCtaText="Read Success Stories"
            secondaryCtaLink="#testimonials"
            className="hero-edu"
          />
        </div>

        <div className="edu-section bg-white" id="about">
          <div className="section-title">
            <span>Why Learn With Me?</span>
            <h2>Bridge the Gap Between Theory and Practice</h2>
          </div>
          <PersonalStory />
        </div>

        <div className="edu-section bg-light" id="skills">
          <div className="section-title">
            <span>What You Will Learn</span>
            <h2>In-Demand Skills for 2024</h2>
          </div>
          <Skills />
        </div>

        <div className="edu-section bg-accent" id="training">
           <div id="courses"></div> {/* Anchor for nav */}
           <div id="mentorship"></div> {/* Anchor for nav */}
           <TrainingOffer />
        </div>

        <div className="edu-section bg-white" id="projects">
          <div className="section-title">
             <span>Student Projects</span>
             <h2>See What My Students Build</h2>
          </div>
          <CaseStudies />
        </div>

        <div className="edu-section bg-light" id="testimonials">
          <Testimonials />
        </div>

        <div className="edu-section bg-white" id="resources">
          <BlogHighlights />
        </div>

        <div className="edu-section bg-primary text-white" id="newsletter">
          <NewsletterSignup />
        </div>

        <div className="edu-section bg-light" id="contact">
          <ContactForm />
        </div>
      </main>

      <footer>
        <div className="footer-content">
          <div className="footer-col">
             <h3>Sait Ibrahim</h3>
             <p>Empowering developers to build the future.</p>
          </div>
          <div className="footer-col">
             <h4>Links</h4>
             <a href="#courses">Courses</a>
             <a href="#resources">Blog</a>
             <a href="#contact">Contact</a>
          </div>
        </div>
        <p className="copyright">&copy; 2023 Sait Ibrahim. Let's code something amazing.</p>
      </footer>
    </div>
  );
};

export default Design4;
