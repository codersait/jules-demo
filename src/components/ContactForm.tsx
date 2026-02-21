import React from 'react';

const ContactForm: React.FC = () => {
  return (
    <section className="contact-form-section" id="contact">
      <h2>Let's Work Together</h2>
      <p>Have a project in mind or want to start training? Get in touch.</p>
      <form className="contact-form">
        <label htmlFor="name">Name</label>
        <input type="text" id="name" name="name" required placeholder="Your Name" />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" required placeholder="Your Email" />

        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} required placeholder="How can I help you?"></textarea>

        <button type="submit" className="btn btn-primary">Send Message</button>
      </form>
    </section>
  );
};

export default ContactForm;
