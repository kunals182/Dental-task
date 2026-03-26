import React from 'react';
import { ArrowRight, Award, GraduationCap, ShieldCheck, CheckCircle2, Star } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <>
      {/* About Dr. Shahul Section */}
      <section className="section about-dr-section" id="about">
        <div className="container">
          <div className="about-wrapper">

            {/* Doctor Image */}
            <div className="about-images" data-aos="fade-right">
              <div className="image-container main-doctor-image">
                <img
                  src="https://drssdental.com/images/hero-section.png"
                  alt="Dr. Shahul Hameed Sattar - Dental Expert"
                  loading="lazy"
                  style={{ transform: 'scaleX(-1)' }}
                />
                <div className="experience-badge styled-badge" data-aos="zoom-in" data-aos-delay="300">
                  <div className="badge-icon">
                    <Award size={22} />
                  </div>
                  <div className="badge-text">
                    <span className="number">15+</span>
                    <span className="label">Years of<br/>Experience</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="about-content" data-aos="fade-left" data-aos-delay="100">
              <div className="section-title text-left">
                <span className="section-tag">About Dr. Shahul</span>
                <h2>Expert Dental Care from a Qualified Professional</h2>
              </div>

              <p className="about-desc">
                Dr. Shahul Hameed Sattar is a highly qualified dental professional specializing in Prosthodontics and Implantology with extensive training from prestigious institutions worldwide.
              </p>

              <div className="achievements-grid">
                <div className="achievement-card" data-aos="fade-up" data-aos-delay="200">
                  <GraduationCap size={26} color="#2563eb" />
                  <span className="achievement-label">BDS, MDS (Prosthodontics)</span>
                </div>
                <div className="achievement-card" data-aos="fade-up" data-aos-delay="300">
                  <ShieldCheck size={26} color="#2563eb" />
                  <span className="achievement-label">Fellow &amp; Diplomate Implantology-BOCI</span>
                </div>
              </div>

              <div className="about-actions mt-4">
                <a href="drshahul.php" className="btn-secondary">
                  Learn More <ArrowRight size={16} />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Award Winning Section */}
      <section className="section award-winning-section" id="awards">
        <div className="container">
          <div className="about-wrapper reverse-layout">

            <div className="about-content" data-aos="fade-right">
              <div className="section-title text-left">
                <span className="section-tag">Award Winning</span>
                <h2>Dental Care —<br/>Bangalore's Premier Clinic</h2>
              </div>

              <div className="stats-wrapper inline-stats" data-aos="fade-up" data-aos-delay="100">
                <div className="stat-item">
                  <div className="stat-number">10,000+</div>
                  <div className="stat-label">Successful Cases</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">15+</div>
                  <div className="stat-label">Years Experience</div>
                </div>
              </div>

              <div className="description-blocks mt-4">
                <div className="desc-block modern-block" data-aos="fade-up" data-aos-delay="200">
                  <CheckCircle2 size={28} color="#2563eb" className="block-icon" />
                  <p>Dr. SS Dental Care embodies the ethos of Customer-friendly, Cost effective and Complete dental solutions.</p>
                </div>
                <div className="desc-block modern-block highlight" data-aos="fade-up" data-aos-delay="300">
                  <Star size={28} color="#f59e0b" fill="#f59e0b" className="block-icon" />
                  <p>With more than 10,000 successful cosmetic and implant cases over a decade, we are one of the best Dental Clinics in Bangalore.</p>
                </div>
              </div>
            </div>

            <div className="about-images" data-aos="fade-left" data-aos-delay="200">
              <div className="image-container awards-image">
                <img
                  src="https://drssdental.com/img/treatment.png"
                  alt="Dental Treatment Results"
                  className="modern-rounded-img"
                  loading="lazy"
                />
                <div className="floating-cards-container">
                  <div className="modern-float-card card-1" data-aos="fade-right" data-aos-delay="400" data-aos-offset="0">
                    <Award size={18} color="#2563eb" />
                    <span>Best Dental Clinic</span>
                  </div>
                  <div className="modern-float-card card-2" data-aos="fade-right" data-aos-delay="500" data-aos-offset="0">
                    <Star size={18} color="#f59e0b" fill="#f59e0b" />
                    <span>5 Star Rated</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default About;
