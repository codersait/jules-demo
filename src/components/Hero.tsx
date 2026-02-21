import React from 'react';

interface HeroProps {
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  className?: string;
}

const Hero: React.FC<HeroProps> = ({
  title,
  subtitle,
  ctaText,
  ctaLink,
  secondaryCtaText,
  secondaryCtaLink,
  className
}) => {
  return (
    <section className={`hero ${className || ''}`}>
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <div className="hero-actions">
        {ctaText && ctaLink && <a href={ctaLink} className="btn btn-primary">{ctaText}</a>}
        {secondaryCtaText && secondaryCtaLink && <a href={secondaryCtaLink} className="btn btn-secondary">{secondaryCtaText}</a>}
      </div>
    </section>
  );
};

export default Hero;
