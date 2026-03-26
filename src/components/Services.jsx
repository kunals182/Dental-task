import React from 'react';
import { ArrowRight } from 'lucide-react';
import './Services.css';

const servicesList = [
  {
    title: "Dental Implants",
    description: "Dental implants provide a permanent solution for missing teeth, offering natural-looking and functional replacements that integrate with your jawbone for long-term stability.",
    image: "https://drssdental.com/images/services/slider/Dental-Implants-Treatment.jpeg",
    link: "dental-implant.php"
  },
  {
    title: "24-72 Hours Dental Implants",
    description: "Get your permanent teeth in just 24-72 hours with our advanced dental implant technology. Experience quick recovery and immediate functionality.",
    image: "https://drssdental.com/images/services/slider/24-72.webp",
    link: "24-72-hr-dental-implant.php"
  },
  {
    title: "Root Canal Treatment",
    description: "Root canal treatment saves infected or damaged teeth by removing the infected pulp and sealing the tooth. Our modern techniques ensure a comfortable experience with minimal discomfort.",
    image: "https://drssdental.com/images/services/slider/root-canal-treatment.png",
    link: "root-canal-treatment.php"
  },
  {
    title: "Smile Designing",
    description: "Transform your smile with our comprehensive smile designing services. We combine art and science to create your perfect smile.",
    image: "https://drssdental.com/images/services/smile-design.jpg",
    link: "smile-designing.php"
  },
  {
    title: "Orthodontics",
    description: "Our orthodontic treatments include traditional braces, clear aligners, and other advanced techniques to correct misaligned teeth and jaws, improving both function and aesthetics.",
    image: "https://drssdental.com/images/services/slider/Orthodontics.webp",
    link: "orthodontics.php"
  },
  {
    title: "Dental Laminates",
    description: "Dental laminates are ultra-thin, custom-made shells that cover the front surface of teeth. Perfect for correcting discoloration, chips, gaps, and minor misalignments.",
    image: "https://drssdental.com/images/services/slider/Dental-Laminates.jpg",
    link: "dental-laminates.php"
  },
  {
    title: "Extraction",
    description: "Safe and comfortable tooth extraction services using advanced techniques and anesthesia to ensure minimal discomfort during the procedure.",
    image: "https://drssdental.com/images/services/slider/extraction.webp",
    link: "extraction.php"
  },
  {
    title: "Cosmetic Dentistry",
    description: "Enhance your smile with our comprehensive cosmetic dentistry services, including teeth whitening, veneers, bonding, and more.",
    image: "https://drssdental.com/images/services/slider/cosmetic.webp",
    link: "cosmetic-dentistry.php"
  },
  {
    title: "General Dentistry",
    description: "Comprehensive general dentistry services including routine check-ups, cleanings, fillings, and more to maintain your oral health.",
    image: "https://drssdental.com/images/services/slider/GeneralDentistry.jpeg",
    link: "general-dentistry.php"
  },
  {
    title: "Preventive Dentistry",
    description: "Our preventive dentistry services include regular check-ups, cleanings, fluoride treatments, and sealants to maintain optimal oral health and prevent dental problems before they start.",
    image: "https://drssdental.com/images/services/slider/GeneralDentistry.jpeg",
    link: "preventive-dentistry.php"
  },
  {
    title: "Pediatric Dentistry",
    description: "Specialized dental care for children, focusing on prevention, early detection, and treatment of dental issues in a child-friendly environment.",
    image: "https://drssdental.com/images/services/slider/pediatric.webp",
    link: "pediatric-dentistry.php"
  },
  {
    title: "Early Childhood Caries",
    description: "Early childhood caries is a serious form of tooth decay in young children. Our specialists provide preventive care, early intervention, and treatment to protect your child's dental health.",
    image: "https://drssdental.com/images/services/slider/EarlyChildhoodCaries.jpeg",
    link: "early-childhood-caries.php"
  },
  {
    title: "Dental Fillings",
    description: "Restore damaged teeth with our high-quality dental fillings. We use modern materials that match your natural tooth color for a seamless look.",
    image: "https://drssdental.com/images/services/slider/dental.webp",
    link: "dental-fillings.php"
  },
  {
    title: "Bridges Dentistry",
    description: "Dental bridges provide a fixed solution for missing teeth, restoring your smile and maintaining proper dental function.",
    image: "https://drssdental.com/images/services/slider/bridges.webp",
    link: "bridges-dentistry.php"
  },
  {
    title: "Dental Fluorosis",
    description: "We provide various treatment options including microabrasion, bleaching, and veneers to restore your smile's natural appearance from fluorosis.",
    image: "https://drssdental.com/images/services/slider/Dental-Fluorosis.webp",
    link: "dental-fluorosis.php"
  },
  {
    title: "Teeth Braces Clips",
    description: "Modern braces and clips for effective teeth alignment. We offer traditional metal braces, ceramic braces, and self-ligating braces.",
    image: "https://drssdental.com/images/services/slider/braces.webp",
    link: "teeth-braces-clips.php"
  },
  {
    title: "Clear Aligners",
    description: "Nearly invisible clear aligners for straightening teeth. A comfortable and convenient alternative to traditional braces.",
    image: "https://drssdental.com/images/services/slider/clear.webp",
    link: "clear-aligners.php"
  },
  {
    title: "Teeth Gap Treatment",
    description: "Comprehensive solutions for closing gaps between teeth, including orthodontic treatment, dental bonding, and veneers.",
    image: "https://drssdental.com/images/services/slider/gap.webp",
    link: "teeth-gap-treatment.php"
  },
  {
    title: "Spacing",
    description: "We offer orthodontic treatment, dental bonding, and veneers to close gaps and create a more uniform, confident smile.",
    image: "https://drssdental.com/images/services/slider/Spacing.jpeg",
    link: "spacing.php"
  },
  {
    title: "Deep Bite",
    description: "A deep bite causes jaw pain, tooth wear, and bite issues. We offer comprehensive treatment plans to correct this condition effectively.",
    image: "https://drssdental.com/images/services/slider/DEEP-BITE.jpg",
    link: "deep-bite.php"
  }
];

const Services = () => {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <span>Our Expertise</span>
          <h2>We Are Specialized In</h2>
          <p className="section-subtitle">
            Dr. SS Dental Care embodies the ethos of Customer-friendly, Cost effective and Complete dental solutions.
          </p>
        </div>

        <div className="services-grid">
          {servicesList.map((service, index) => (
            <div
              className="service-card"
              key={index}
              data-aos="fade-up"
              data-aos-delay={Math.min(index * 50, 300)}
            >
              <div className="service-image">
                <img src={service.image} alt={service.title} loading="lazy" />
              </div>
              <div className="service-content">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <a href={service.link} className="service-link">
                  Learn more
                  <span className="link-icon"><ArrowRight size={14} /></span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
