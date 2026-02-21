import React from 'react';

const NewsletterSignup: React.FC = () => {
  return (
    <section className="newsletter-signup">
      <h3>Stay Updated</h3>
      <p>Get the latest on React Native, AI, and Frontend Development directly to your inbox.</p>
      <form className="newsletter-form">
        <input type="email" placeholder="Your email address" required />
        <button type="submit" className="btn btn-primary">Subscribe</button>
      </form>
    </section>
  );
};

export default NewsletterSignup;
