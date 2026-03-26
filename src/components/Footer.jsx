import React from 'react';
import { Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-area" id="contact">
      <div className="container">
        <div className="footer-grid">

          <div className="footer-widget brand-widget" data-aos="fade-up" data-aos-delay="0">
            <a href="/" className="footer-logo">
              <img src="https://drssdental.com/images/lo.png" alt="Dr. SS Dental" loading="lazy" />
              <div className="logo-text">
                <span className="clinic-name">Dr. SS Dental Care</span>
                <span className="specialization">Advanced Dental Implant Center</span>
              </div>
            </a>
            <div className="footer-desc">
              <div className="hours-item">
                <span className="day">Monday - Saturday</span>
                <span className="time">09:00am – 09:00pm</span>
                <span className="time">Sunday Closed</span>
              </div>
            </div>
          </div>

          <div className="footer-widget links-widget" data-aos="fade-up" data-aos-delay="100">
            <h3 className="widget-title">Quick Links</h3>
            <ul className="footer-menu">
              <li><a href="/">Home</a></li>
              <li><a href="#about">About Clinic</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#appointment">Appointment Now</a></li>
              <li><a href="https://drssdental.com/blog/">Blog</a></li>
            </ul>
          </div>

          <div className="footer-widget links-widget" data-aos="fade-up" data-aos-delay="200">
            <h3 className="widget-title">Services</h3>
            <ul className="footer-menu scrollable-links">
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
          </div>

          <div className="footer-widget contact-widget" data-aos="fade-up" data-aos-delay="300">
            <h3 className="widget-title">Contact Us</h3>
            <ul className="contact-info">
              <li>
                <MapPin size={20} className="contact-icon" />
                <span>#535, Asadel, 23rd Main Road, 22nd Cross Rd, Paringipalya circle, Sector 2, HSR Layout, Bengaluru, Karnataka 560102</span>
              </li>
              <li>
                <Phone size={20} className="contact-icon" />
                <a href="tel:+918884645500">+91 8884645500</a>
              </li>
              <li>
                <Phone size={20} className="contact-icon" />
                <a href="tel:+919901291416">+91 9901291416</a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="bottom-inner">
            <div className="social-links">
              <a href="https://www.facebook.com/drssdental.care/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={20} /></a>
              <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
              <a href="https://www.instagram.com/drssdental/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={20} /></a>
            </div>
            <p>&copy; {new Date().getFullYear()} Dr.SS Dental Care & Advanced Dental Implant Center. All Rights Reserved. </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
