// Navbar component updated to match original links and content exactly with a premium two-tier design
import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Menu, X, ChevronDown, MapPin, Clock } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar - Hidden on mobile, shows contact details and hours */}
      <div className={`navbar-topbar ${isScrolled ? 'hidden' : ''}`}>
        <div className="container topbar-inner">
          <div className="topbar-left">
            <div className="topbar-item">
              <MapPin size={14} />
              <span>HSR Layout, Bengaluru</span>
            </div>
            <div className="topbar-item">
              <Clock size={14} />
              <span>Mon-Sat: 09:00am - 09:00pm</span>
            </div>
          </div>
          <div className="topbar-right">
            <a href="tel:+918884645500" className="topbar-item hoverable">
              <Phone size={14} />
              <span>+91 8884645500</span>
            </a>
          </div>
        </div>
      </div>

      <header className={`navbar-area ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-wrapper">
          <a href="/" className="logo-link">
            <img src="https://drssdental.com/images/lo.png" alt="Dr. SS Dental" style={{height: '50px'}} />
            <div className="logo-text">
              <span className="clinic-name">Dr. SS Dental Care</span>
              <span className="specialization">Advanced Dental Implant Center</span>
            </div>
          </a>

          <nav className={`main-nav ${isMobileMenuOpen ? 'active' : ''}`}>
            <ul className="nav-menu">
              <li><a href="/" className="nav-link active">Home</a></li>
              <li className="has-dropdown">
                <a href="#services" className="nav-link">Services <ChevronDown size={14} /></a>
                <ul className="dropdown-menu">
                  <li><a href="#">Dental Implant</a></li>
                  <li><a href="#">24–72 Hours Dental Implants</a></li>
                  <li><a href="#">Root Canal Treatment</a></li>
                  <li><a href="#">Smile Designing</a></li>
                  <li><a href="#">Orthodontics</a></li>
                  <li><a href="#">Dental Laminates</a></li>
                  <li><a href="#">Extraction</a></li>
                  <li><a href="#">Cosmetic Dentistry</a></li>
                  <li><a href="#">General Dentistry</a></li>
                  <li><a href="#">Preventive Dentistry</a></li>
                  <li><a href="#">Pediatric Dentistry</a></li>
                  <li><a href="#">Early Childhood Caries</a></li>
                  <li><a href="#">Dental Filling</a></li>
                  <li><a href="#">Bridges Dentistry</a></li>
                  <li><a href="#">Dental Fluorosis</a></li>
                  <li><a href="#">Teeth Braces Clips</a></li>
                  <li><a href="#">Clear Aligners</a></li>
                  <li><a href="#">Teeth Gap Treatment</a></li>
                  <li><a href="#">Spacing</a></li>
                  <li><a href="#">Deep Bite</a></li>
                </ul>
              </li>
              <li className="has-dropdown">
                <a href="#about" className="nav-link">About <ChevronDown size={14} /></a>
                <ul className="dropdown-menu">
                  <li><a href="#">About Clinic</a></li>
                  <li><a href="#">Dr. Shahul</a></li>
                </ul>
              </li>
              <li className="has-dropdown">
                <a href="#" className="nav-link">Our Team <ChevronDown size={14} /></a>
                <ul className="dropdown-menu">
                  <li><a href="#">Clinical Director Dr. Shahul</a></li>
                  <li><a href="#">Orthodontist & aligner specialist</a></li>
                  <li><a href="#">Oral Diagnostician & Radiologist</a></li>
                  <li><a href="#">Dermatologist & Cosmetologist</a></li>
                  <li><a href="#">Consultant Oral & Maxillofacial Surgeon</a></li>
                  <li><a href="#">Pediatric Dentistry (HSR Branch)</a></li>
                </ul>
              </li>
              <li><a href="#gallery" className="nav-link">Gallery</a></li>
              <li><a href="https://drssdental.com/blog/" className="nav-link">Blog</a></li>
              <li><a href="#contact" className="nav-link">Contact</a></li>
            </ul>

            <div className="nav-actions">
              <a href="#appointment" className="btn-primary">
                <Calendar size={18} /> Book Appointment
              </a>
            </div>
          </nav>

          <button 
            className="mobile-menu-btn" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>
    </>
  );
};

export default Navbar;
