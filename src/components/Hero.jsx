import React from 'react';
import { ArrowRight, Star, Award, ShieldCheck, Phone } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section" id="home">
      {/* Ambient blob backgrounds */}
      <div className="hero-blob-1"></div>
      <div className="hero-blob-2"></div>
      <div className="hero-blob-3"></div>
      
      <div className="container">
        <div className="hero-content-wrapper">

          {/* ── Left: Text ── */}
          <div className="hero-text-content" data-aos="fade-right" data-aos-duration="1100">
            <div className="hero-badge">
              <ShieldCheck size={15} />
              <span>Award Winning Dental Clinic in Bangalore</span>
            </div>
            
            <h1 className="hero-title">
              Experience the True <br />
              <span className="text-gradient">Joy of Smiling</span>
            </h1>
            
            <p className="hero-description">
              Dr. SS Dental Care brings an amalgamation of quality yet 
              affordable dentistry right to your doorstep. Get complete dental solutions in Kasturi Nagar.
            </p>
            
            <div className="hero-actions">
              <a href="#appointment" className="btn-primary">
                Book Appointment <ArrowRight size={17} />
              </a>
              <a href="tel:+918884645500" className="btn-outline">
                <Phone size={16} /> Call +91 8884645500
              </a>
            </div>

            {/* Clean Stats Strip */}
            <div className="hero-stats" data-aos="fade-up" data-aos-delay="400">
              <div className="stat-item">
                <span className="stat-number">15+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat-sep">·</div>
              <div className="stat-item">
                <span className="stat-number">40K+</span>
                <span className="stat-label">Happy Patients</span>
              </div>
              <div className="stat-sep">·</div>
              <div className="stat-item">
                <span className="stat-number">10K+</span>
                <span className="stat-label">Implant Cases</span>
              </div>
              <div className="stat-sep">·</div>
              <div className="stat-item">
                <span className="stat-number">5.0 ★</span>
                <span className="stat-label">Google Rating</span>
              </div>
            </div>
          </div>

          {/* ── Right: Image ── */}
          <div className="hero-image-content" data-aos="fade-left" data-aos-duration="1100" data-aos-delay="150">
            <div className="image-composition">
              <div className="main-image-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1629909615184-74f495363b67?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Happy Dental Patient Smiling" 
                  className="main-image"
                />
                <div className="image-overlay-gradient"></div>
              </div>
              
              <div className="floating-card expert-card" data-aos="zoom-in" data-aos-delay="600">
                <div className="expert-avatar">
                  <Award size={22} color="#2563eb" />
                </div>
                <div className="expert-info">
                  <span className="expert-title">Top Rated</span>
                  <div className="expert-stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} fill="#f59e0b" color="#f59e0b" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
