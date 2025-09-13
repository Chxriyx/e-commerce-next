'use client'
import SubHeading from '@/components/common/SubHeading';
import Image from 'next/image';
import React from 'react';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/splide/dist/css/themes/splide-default.min.css';

import testimonial1 from "@/public/images/testimonial-image.png"; // Single static image
import quote from "@/public/images/quote.png";

// Review data
const reviews = [
  {
    quote: "Massive shout out to Ashley from the Mentor Support Service. Ashley provided lots of important advice when submitting and reviewing work!",
    name: "Steven",
    location: "United Kingdom"
  },
  {
    quote: "The support I received from this service was invaluable. My mentor helped me stay on track and offered great insights!",
    name: "Emily",
    location: "Canada"
  },
  {
    quote: "Fantastic experience! I was able to submit my work with confidence thanks to the great advice provided by the mentors.",
    name: "John",
    location: "Australia"
  }
];

const Testimonial = () => {
  return (
    <div className='pt-20 lg:pt-[100px] testimonialWrapper'>
      <div className="container max-w-7xl mb-8 text-center">
        <div className='mb-10'>
          <span className="bg-purple-50 text-purple-800 text-ms px-4 py-3 border-ash-300 rounded-full">
            Testimonials
          </span>
        </div>
        <SubHeading text="Success Through Expert Guidance" />
      </div>

      <div className='mt-20'>
        <div className="container max-w-7xl mx-auto">
          <div className="lg:grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Static Image Section */}
            <div className="lg:col-span-4 xl:col-span-4 4xl:col-span-3">
              <Image
                src={testimonial1}
                alt="testimonial-static"
                className=""
              />
            </div>

            {/* Splide Slider Section for Reviews */}
            <div className="lg:col-span-8 xl:col-span-8 4xl:col-span-9 mt-5 lg:mt-0">
              <Splide
                options={{
                  type: 'loop',      // Loop through slides
                  perPage: 1,        // Show one slide at a time
                  perMove: 1,        // Move one slide at a time
                  autoplay: true,   // Disable autoplay
                  pauseOnHover: true,// Pause on hover
                  arrows: false,     // Disable arrows
                  pagination: true,  // Show pagination dots
                  speed: 800         // Smooth transitions
                }}
              >
                {reviews.map((review, index) => (
                  <SplideSlide key={index}>
                    <div className="bg-purple-550 p-12 rounded-2xl mx-1">
                      <Image
                        src={quote}
                        alt='quote'
                        className=""
                      />
                      <p className="mt-5 text-gray-1100 font-medium text-base sm:text-xl testimonial-desc">
                        {review.quote}
                      </p>
                      <p className="mt-7 text-gray-1100 font-semibold text-lg">
                        {review.name}
                      </p>
                      <p className='text-gray-1100 font-normal mt-1'>{review.location}</p>
                    </div>
                  </SplideSlide>
                ))}
              </Splide>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Testimonial;
