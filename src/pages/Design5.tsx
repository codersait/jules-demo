import React from 'react';
import Hero from '../components/Hero';
import Skills from '../components/Skills';
import CaseStudies from '../components/CaseStudies';
import TrainingOffer from '../components/TrainingOffer';
import BlogHighlights from '../components/BlogHighlights';
import Testimonials from '../components/Testimonials';
import NewsletterSignup from '../components/NewsletterSignup';
import ContactForm from '../components/ContactForm';
import './Design5.css';

const Design5: React.FC = () => {
  return (
    <div className="design-5">
      <header className="startup-header">
        <div className="logo-startup">Sait.dev</div>
        <nav>
          <a href="#expertise">Expertise</a>
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#contact" className="btn-startup-nav">Hire Me</a>
        </nav>
      </header>

      <main>
        <div className="startup-hero-section">
          <Hero
            title="Scalable Frontend Architecture for High-Growth Startups"
            subtitle="I help founders and teams build production-ready mobile and web applications with React & AI."
            ctaText="See My Portfolio"
            ctaLink="#work"
            secondaryCtaText="Get a Quote"
            secondaryCtaLink="#contact"
            className="hero-startup"
          />
          <div className="hero-stats">
            <div className="stat">
              <span className="number">50+</span>
              <span className="label">Projects Delivered</span>
            </div>
            <div className="stat">
              <span className="number">5yr</span>
              <span className="label">Experience</span>
            </div>
            <div className="stat">
              <span className="number">100%</span>
              <span className="label">Client Satisfaction</span>
            </div>
          </div>
        </div>

        <div className="startup-section section-grey" id="expertise">
          <div className="container">
            <div className="section-header">
               <h2>Technical Expertise</h2>
               <p>Leveraging modern tech stacks to deliver superior results.</p>
            </div>
            <Skills />
          </div>
        </div>

        <div className="startup-section" id="work">
          <div className="container">
            <div className="section-header">
               <h2>Featured Work</h2>
               <p>A selection of projects that drove business growth.</p>
            </div>
            <CaseStudies />
          </div>
        </div>

        <div className="startup-section section-dark" id="services">
          <div className="container">
            <TrainingOffer />
          </div>
        </div>

        <div className="startup-section section-grey" id="testimonials">
          <div className="container">
             <div className="section-header">
               <h2>Client Testimonials</h2>
             </div>
            <Testimonials />
          </div>
        </div>

        <div className="startup-section" id="blog">
          <div className="container">
             <div className="section-header">
               <h2>Insights</h2>
             </div>
            <BlogHighlights />
          </div>
        </div>

        <div className="startup-section section-newsletter" id="newsletter">
          <div className="container">
            <NewsletterSignup />
          </div>
        </div>

        <div className="startup-section section-contact" id="contact">
          <div className="container">
            <ContactForm />
          </div>
        </div>
      </main>

      <footer className="startup-footer">
        <div className="container">
          <div className="footer-flex">
            <div className="brand">
              <h3>Sait.dev</h3>
              <p>Building the next generation of web and mobile experiences.</p>
            </div>
            <div className="links">
              <a href="#">LinkedIn</a>
              <a href="#">GitHub</a>
              <a href="#">Twitter</a>
            </div>
          </div>
          <div className="legal">
            &copy; 2023 Sait Ibrahim. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Design5;
