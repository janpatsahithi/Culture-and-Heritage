// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';

// Simple component to hold the feature icon/text
const FeatureCard = ({ title, icon, link, style }) => (
    // The Link component wrapper ensures the entire card is clickable
    <Link to={link} className="feature-card" style={style}>
        {/* Icon: Styled via inline style to use CSS variable for color */}
        <div style={{fontSize: '3em', marginBottom: '10px', color: 'var(--color-secondary)'}}>{icon}</div>
        
        {/* Heading */}
        <h3>{title}</h3>
        
        {/* Descriptive Text */}
        <p style={{fontSize: '0.9em', color: 'var(--color-text-light)'}}>Start exploring now.</p>
    </Link>
);

const HomePage = () => {
  return (
    <div>
      {/* 1. Hero Section (Maximum Visual Impact) */}
      <section className="hero-section">
        
        {/* The small, centered badge (IN Discover the Soul of India) */}
        <div 
            style={{ 
                padding: '8px 20px', 
                backgroundColor: 'white', 
                borderRadius: '30px', 
                fontWeight: 'bold', 
                color: 'var(--color-primary-text)',
                boxShadow: 'var(--shadow-card)',
                marginBottom: 'var(--space-lg)'
            }}>
            IN Discover the Soul of India
        </div>

        {/* The large, dual-colored title (Saffron/Dark Text) */}
        <h1 className="hero-title-main">
            {/* Accent color applied to "Incredible India" */}
            <span style={{color: 'var(--color-secondary)'}}>Incredible India</span><br/>
            Explore Culture & Heritage
        </h1>
        
        <p className="hero-description">
            Immerse yourself in the vibrant tapestry of India's ancient traditions, majestic monuments, and living heritage through interactive tours, workshops, and cultural experiences.
        </p>

        {/* Dual CTA Buttons (Start Exploring & View Virtual Tours) */}
        <div className="hero-cta-group">
            <Link to="/tours" className="btn-primary hero-cta-primary">
                Start Exploring →
            </Link>
            <button className="btn-primary hero-cta-secondary">
                View Virtual Tours
            </button>
        </div>
      </section>

      {/* 2. Core Features Overview (The main four-card grid) */}
      <section className="features-section">
        <h2>Your Journey Starts Here</h2>
        
        {/* Feature Grid: Uses standard CSS grid defined in global.css */}
        <div className="feature-grid">
            <FeatureCard title="Cultural Tours" icon="🏛️" link="/tours" />
            <FeatureCard title="Workshops & Courses" icon="🎨" link="/workshops" />
            <FeatureCard title="Artisan Marketplace" icon="🛍️" link="/marketplace" />
            <FeatureCard title="Gamified Quizzes" icon="🏆" link="/quizzes" />
        </div>
      </section>

      {/* 3. Secondary Call-to-Action Section (Account creation prompt) */}
      <section className="events-section" style={{backgroundColor: 'white', paddingTop: '100px', paddingBottom: '100px'}}>
        <div style={{color: 'var(--color-primary-text)'}}>
            <div style={{textAlign: 'center', marginBottom: 'var(--space-lg)'}}>
                {/* Placeholder image for a palette/discovery icon */}
                <img src="https://via.placeholder.com/60/FFB317/FFFFFF?text=🎨" alt="Palette Icon" style={{marginBottom: 'var(--space-md)'}} />
                
                <h2>Ready to Discover <span style={{color: 'var(--color-secondary)'}}>India's Hidden Treasures</span>?</h2>
                <p style={{maxWidth: '700px', margin: '0 auto'}}>
                    Join thousands of explorers, learners, and culture enthusiasts experiencing India's heritage in ways never before possible.
                </p>
            </div>
            
            {/* Dual CTA Buttons: Create Account / Demo Video */}
            <div className="hero-cta-group" style={{justifyContent: 'center'}}>
                <button className="btn-primary hero-cta-primary" style={{marginTop: 0}}>
                    Create Free Account →
                </button>
                <button className="btn-primary hero-cta-secondary" style={{marginTop: 0}}>
                    Watch Demo Video
                </button>
            </div>
            
            {/* Value Props Checkmarks */}
            <div style={{display: 'flex', justifyContent: 'center', gap: '50px', marginTop: 'var(--space-md)', fontSize: '0.9em', color: 'var(--color-text-light)'}}>
                <span>✔️ Free to Start</span>
                <span>✔️ No Credit Card</span>
                <span>✔️ Cancel Anytime</span>
            </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;