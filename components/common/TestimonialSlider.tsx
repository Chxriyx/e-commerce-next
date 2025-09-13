"use client";
import React, { useEffect, useRef } from 'react';
import { Splide, SplideSlide, SplideTrack } from '@splidejs/react-splide';
import '@splidejs/splide/dist/css/splide.min.css';

interface SliderCard {
  title: string;
  content: string;
  author: string;
  location: string;
  image: string; // image is a string representing the URL
}

interface TestimonialSliderProps {
  sliderCards: SliderCard[];
}

const TestimonialSlider: React.FC<TestimonialSliderProps> = ({ sliderCards }) => {
  const splideRef = useRef<Splide>(null);

  useEffect(() => {
    const splideElement = document.querySelector('.splide') as any;
    splideElement.addEventListener('mounted', setActiveSlide);
    splideElement.addEventListener('moved', setActiveSlide);
    return () => {
      splideElement.removeEventListener('mounted', setActiveSlide);
      splideElement.removeEventListener('moved', setActiveSlide);
    };
  }, []);

  const setActiveSlide = () => {
    const slides = document.querySelectorAll('.splide__slide');
    const centerIndex = Math.floor(slides.length / 2);
    slides.forEach((slide, index) => {
      if (index === centerIndex) {
        slide.classList.add('is-active');
      } else {
        slide.classList.remove('is-active');
      }
    });
  };

  const handlePrev = () => {
    if (splideRef.current) {
      splideRef.current.go('<');
    }
  };

  const handleNext = () => {
    if (splideRef.current) {
      splideRef.current.go('>');
    }
  };

  return (
    <div className="testimonial-slider-container">
      <div className="slider-wrapper">
        <Splide
          ref={splideRef}
          options={{
            type: 'loop',
            perPage: 1,
            perMove: 1,
            autoplay: true,
            focus: 'center',
            gap: '2rem',
            speed: 600,
            pagination: false,
            arrows: false,
            breakpoints: {
              640: {
                perPage: 1,
              },
            },
          }}
          hasTrack={false}
        >
          <div className="custom-wrapper">
            <SplideTrack>
              {sliderCards.map((card, index) => (
                <SplideSlide key={index}>
                  <div className="testimonial-slide rounded-2xl overflow-hidden">
                    <div className="testimonial-content p-6 text-white" style={{
                      backgroundImage: `url(${card.image})`, // Fix applied here
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}>
                      <div className='z-10'>
                        <p className="text-xs md:text-lg mb-4">{card.content}</p>
                        <div className="testimonial-author mb-10">
                          <p className="font-semibold">{card.author}</p>
                          <p className="text-xs md:text-lg">{card.location}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </SplideSlide>
              ))}
            </SplideTrack>
          </div>
        </Splide>
        <div className="custom-arrows container max-w-7xl">
          <button className="custom-arrow custom-arrow--prev" onClick={handlePrev}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button className="custom-arrow custom-arrow--next" onClick={handleNext}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestimonialSlider;
