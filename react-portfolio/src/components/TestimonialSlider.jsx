import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './TestimonialSlider.css'; // Import the CSS file below

// Icon components (or you can use react-bootstrap-icons)
const ChevronLeft = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"></polyline>
  </svg>
);

const ChevronRight = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

const ArrowUp = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="19" x2="12" y2="5"></line>
    <polyline points="5 12 12 5 19 12"></polyline>
  </svg>
);

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="testimonial-card">
      {/* Quote Icon */}
      <div className="quote-icon">
        <svg viewBox="0 0 24 24">
          <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
        </svg>
      </div>

      {/* Name and Title */}
      <div className="mb-4">
        <h3 className="testimonial-name">
          {testimonial.name}
          <span className="testimonial-title"> / {testimonial.title}</span>
        </h3>
      </div>

      {/* Content */}
      <p className="testimonial-content">
        {testimonial.content}
      </p>
    </div>
  );
};

const TestimonialSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const testimonials = [
    {
      id: 1,
      name: "Bobs Hanely",
      title: "Director at Spotify",
      content: "Sed elit quam, iaculis sed semper sit amet udin vitae nibh. Rubino at magna akal semperFusce commodo molestie luctus.Lorem ipsum Dolor tusima olatiup."
    },
    {
      id: 2,
      name: "Ryan Betthalyn",
      title: "Director at Chobham Manor",
      content: "Sed elit quam, iaculis sed semper sit amet udin vitae nibh. Rubino at magna akal semperFusce commodo molestie luctus.Lorem ipsum Dolor tusima olatiup."
    },
    {
      id: 3,
      name: "Sarah Mitchell",
      title: "CEO at TechCorp",
      content: "Sed elit quam, iaculis sed semper sit amet udin vitae nibh. Rubino at magna akal semperFusce commodo molestie luctus.Lorem ipsum Dolor tusima olatiup."
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="testimonial-section">
      <div className="container">
        {/* Navigation Arrows - Desktop Only */}
        <div className="row d-none d-md-flex">
          <div className="col-12">
            <div className="nav-arrows">
              <button 
                onClick={prevSlide} 
                className="nav-btn"
                aria-label="Previous testimonial"
              >
                <ChevronLeft />
              </button>
              <button 
                onClick={nextSlide} 
                className="nav-btn"
                aria-label="Next testimonial"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop View - 2 Cards */}
        <div className="row g-4 d-none d-md-flex">
          {testimonials.slice(currentSlide, currentSlide + 2).map((testimonial) => (
            <div className="col-md-6" key={testimonial.id}>
              <TestimonialCard testimonial={testimonial} />
            </div>
          ))}
        </div>

        {/* Mobile View - Single Card */}
        <div className="row d-md-none">
          <div className="col-12">
            <TestimonialCard testimonial={testimonials[currentSlide]} />
            
            {/* Mobile Navigation */}
            <div className="mobile-nav">
              <button 
                onClick={prevSlide} 
                className="mobile-nav-btn"
                aria-label="Previous testimonial"
              >
                <ChevronLeft />
              </button>
              <button 
                onClick={nextSlide} 
                className="mobile-nav-btn"
                aria-label="Next testimonial"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`scroll-top-btn ${!showScrollTop ? 'hidden' : ''}`}
        aria-label="Scroll to top"
      >
        <ArrowUp />
      </button>
    </div>
  );
};

export default TestimonialSlider;
