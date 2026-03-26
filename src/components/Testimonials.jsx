import React from 'react';
import { Star, Quote } from 'lucide-react';
import './Testimonials.css';

const testimonialsData = [
  {
    name: "John Davis",
    date: "2 months ago",
    text: "Excellent service! Dr. Shahul is very professional and makes you feel comfortable. The clinic is spotless and uses modern equipment. Highly recommend for any dental procedures.",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
    rating: 5
  },
  {
    name: "Sarah Williams",
    date: "1 month ago",
    text: "Got my dental implants done here. The process was smooth, and the 24-72 hours implant option is a game changer. Friendly staff and exceptional care throughout the treatment.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
    rating: 5
  },
  {
    name: "Michael Chen",
    date: "3 weeks ago",
    text: "Best dental clinic in Bangalore! They explained every step of my root canal treatment clearly. Very cost-effective compared to other high-end clinics.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
    rating: 5
  }
];

const galleryImages = [
  "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1629909615184-74f495363b67?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
];

const Testimonials = () => {
  return (
    <section className="section bg-light" id="gallery">
      <div className="container">
        <div className="section-title" data-aos="fade-up">
          <span>Patient Stories</span>
          <h2>What Our Patients Say</h2>
          <p className="section-subtitle">
            Read transparent reviews from our patients about their experiences at Dr. SS Dental Care.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonialsData.map((review, index) => (
            <div 
              className="testimonial-card" 
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="quote-icon">
                <Quote size={24} />
              </div>
              <div className="rating-stars">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="#fbbc04" color="#fbbc04" />
                ))}
              </div>
              <p className="review-text">"{review.text}"</p>
              
              <div className="reviewer-info">
                <img src={review.avatar} alt={review.name} className="reviewer-img" loading="lazy" />
                <div className="reviewer-details">
                  <h4>{review.name}</h4>
                  <span className="review-date">{review.date}</span>
                </div>
                <div className="google-badge">
                   <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google Review" width="24" height="24" loading="lazy" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Gallery Section Integrated */}
        <div className="gallery-section mt-5pt">
          <div className="section-title" data-aos="fade-up">
            <span>Our Clinic</span>
            <h2>State-of-the-art Infrastructure</h2>
          </div>
          
          <div className="gallery-grid">
            {galleryImages.map((img, index) => (
              <div 
                className="gallery-item" 
                key={index}
                data-aos="zoom-in-up"
                data-aos-delay={index * 100}
              >
                <img src={img} alt={`Clinic View ${index + 1}`} loading="lazy" />
                <div className="gallery-overlay">
                  <span>View Full Image</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
