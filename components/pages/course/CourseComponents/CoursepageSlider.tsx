import React, { useEffect, useRef } from 'react';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/splide/dist/css/splide.min.css';

interface Card {
  id: string;
  title: string;
  text: string;
  imageUrl: string;
}

interface SliderData {
  id: string;
  title: string;
  description: string;
  cards: Card[];
  createdAt: string;
  updatedAt: string;
}

interface CourseProps {
  course: {
    course_slider?: {
      slider?: SliderData;
    } | null;
  };
}

const SliderComponent: React.FC<CourseProps> = ({ course }) => {
  const splideRef = useRef<Splide>(null);
  const slider = course.course_slider?.slider;

  useEffect(() => {
    const splide = splideRef.current?.splide;
    if (splide) {
      splide.on('move', () => {
        const slides = document.querySelectorAll('.splide .splide__slide');
        slides.forEach((slide) => {
          slide.classList.add('is-visible');
        });
      });
    }
  }, []);

  // Check if slider or slider.cards is not defined or empty
  if (!slider || !slider.cards || slider.cards.length === 0) {
    return null;
  }

  return (
    <section className="sliderwho" id="slider">
      <div className="mt-">
        <h2 className="text-black-600 font-medium text-lg sm:text-2xl">{slider.title}</h2>
        <p className="text-black-600 font-normal text-base sm:text-lg mt-3">
          {slider.description}
        </p>
        <div className="mt-12">
          <section className="relative" aria-label="carousel with product cards">
            <Splide
              ref={splideRef}
              options={{
                type: 'slide',
                autoWidth: true,
                autoplay: false,
                trimSpace: true,
                arrows: true,
                pagination: false,
                gap: '1rem',
                perMove: 1,
              }}
            >
              {slider.cards.map((card) => (
                <SplideSlide key={card.id}>
                  <a>
                    <div className="image">
                      <div className="slider-inside-wrapper">
                        <div className="slider-card-btn">{card.title}</div>
                        <p className="slider-card-text text-base font-normal text-white mt-5">{card.text}</p>
                      </div>
                      <img src={card.imageUrl} className="product-image w-[300px]" alt={card.title} />
                    </div>
                  </a>
                </SplideSlide>
              ))}
            </Splide>
          </section>
        </div>
      </div>
    </section>
  );
};

export default SliderComponent;
