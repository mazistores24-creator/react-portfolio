import React, { useState, useEffect, useRef } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import './ProjectSlider.css';

const ArrowUp = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="19" x2="12" y2="5"></line>
    <polyline points="5 12 12 5 19 12"></polyline>
  </svg>
);

const ProjectSlider = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  const projects = [
    {
      id: 1,
      category: "Residential",
      title: "Cubic Villa",
      image: "work-1.webp",
      link: "#"
    },
    {
      id: 2,
      category: "Architecture",
      title: "OBERO",
      image: "work-2.webp",
      link: "#"
    },
    {
      id: 3,
      category: "Commercial",
      title: "ABC Financial Bank",
      image: "work-3.webp",
      link: "#"
    },
    {
      id: 4,
      category: "Interior",
      title: "B6-No.5 OLA Tower",
      image: "work-4 (1) - Copy.webp",
      link: "#"
    },
    {
      id: 5,
      category: "Residential",
      title: "Cubic Villa",
      image: "work-1.webp",
      link: "#"
    },
    {
      id: 6,
      category: "Architecture",
      title: "OBERO",
      image: "work-2.webp",
      link: "#"
    },
    {
      id: 7,
      category: "Commercial",
      title: "ABC Financial Bank",
      image: "work-3.webp",
      link: "#"
    },
    {
      id: 8,
      category: "Interior",
      title: "B6-No.5 OLA Tower",
      image: "work-4 (1) - Copy.webp",
      link: "#"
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

  return (
    <div className="project-slider-section">
      <Swiper
        modules={[Navigation]}
        slidesPerView={1}
        spaceBetween={0}
        loop={true}
        loopedSlides={8}
        slidesPerGroup={1}
        speed={800}
        navigation={true}
        breakpoints={{
          768: {
            slidesPerView: 4,
            spaceBetween: 0,
            slidesPerGroup: 1,
            loop: true,
            loopedSlides: 8,
          },
        }}
        className="project-swiper"
      >
        {projects.map((project) => (
          <SwiperSlide key={project.id}>
            <div className="project-card pt-5 ">
              <img
                src={project.image}
                alt={project.title}
                className="project-image pt-5 pb-5 g-0"
              />
              <div className="project-overlay">
                <p className="project-category">{project.category}</p>
                <h3 className="project-title">{project.title}</h3>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ProjectSlider;