"use client";
import React, { useState } from 'react';
import openBook from "@/public/images/Open-Book-Streamline-Core.svg";
import buttonArrow from "@/public/images/arrow-up-right.svg";
import TestimonialImage from "@/public/images/hero-testimonial-image.png";
import backgroundImage from "@/public/images/bannerLine.png";
import Link from 'next/link';
import dynamic from 'next/dynamic';

// Dynamically import non-essential components
const CommonEnquireModal = dynamic(() => import('@/components/common/EnquireModal'), { ssr: false });
const PartnersSection = dynamic(() => import('./Partners'), { ssr: false });

const Hero: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleModalToggle = () => {
    setIsModalOpen(!isModalOpen);
  };

  const handleScrollToCourses = () => {
    const courseSection = document.getElementById("courses");
    if (courseSection) {
      courseSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className="bg-teal-900 text-white pt-10 sm:pt-20 round-section"
      style={{
        backgroundImage: `url(${backgroundImage.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container max-w-7xl mx-auto">
        <h1 className="text-2xl sm:text-lg md:text-6xl lg:text-7xl font-bold text-center mb-8">
          Master Project Management
          <p className="bg-white text-black-900 px-2 py-1 w-max mx-auto mt-2 lg:mt-0">with PRINCE2®</p>
        </h1>
        <p className="text-xs md:text-lg lg:text-lg text-center mb-8">
          Achieve Excellence in Every Project. Get Certified Today.
        </p>
        <div className="flex justify-center space-x-4 mb-12">
          <button
            className="bg-black-600 rounded-lg hover:bg-gray-800 text-ash-300 text-sm md:text-lg font-medium py-3 px-6 transition-colors duration-300 ease-in-out text-nowrap"
            onClick={handleScrollToCourses}
          >
            Get started now
          </button>
          <a href="https://calendly.com/enrol-prince2/30min" target="_blank" rel="noopener noreferrer">
            <button className="bg-white hover:bg-gray-100 text-black-900 text-sm md:text-lg font-medium py-3 px-6 rounded-lg transition-colors duration-300 ease-in-out text-nowrap">
              Schedule a call
            </button>
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mb-12">
          <div className="bg-white text-black-900 p-4 rounded-lg">
            <h2 className="text-md md:text-3xl lg:text-4xl font-bold mb-4 md:max-w-72 text-black-600">
              Ready to Get Started?
            </h2>
            <p className="mb-4 text-xs md:text-sm font-medium text-black-600">
              Reach out for more information or to book your course. We're here to support your success.
            </p>
            <div className="flex items-center justify-between">
              <div className="flex">
                <img src={TestimonialImage.src} className='h-14' alt="testimonial" />
              </div>
              <button onClick={handleModalToggle} className="flex items-center font-semibold space-x-2 px-2 py-1 rounded-xl border border-gray-950 text-xs text-black-600">
                Get Advisor Support 
                <span className='pl-1'>
                  <img src={buttonArrow.src} className='w-3' alt="open-book" />
                </span>
              </button>
            </div>
            {isModalOpen && (
              <CommonEnquireModal isOpen={isModalOpen} onClose={handleModalToggle}/>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {[
                { bgColor: 'bg-pink-100', title: 'Foundation' },
                { bgColor: 'bg-green-300', title: 'Practitioner' }
              ].map((item, index) => (
                <div key={index} className="bg-white text-black-600 p-3 rounded-lg shadow-md">
                  <div className="flex justify-between items-center">
                    <div className={`w-8 h-8 ${item.bgColor} rounded-full flex items-center justify-center`}>
                      <img src={openBook.src} className='w-3' alt="open-book" />
                    </div>
                  </div>
                  <p className='text-xs text-black-600 pt-2'>PRINCE2®</p>
                  <div className="flex items-center justify-between space-x-3 pt-1">
                    <span className="font-bold text-md text-black-600">
                      {item.title}
                    </span>
                    <Link href={`/courses/prince2-${item.title.toLowerCase()}-certification`} passHref>
                      <button className="flex items-center font-semibold space-x-2 px-2 py-1 rounded-xl border border-gray-950 text-xs text-black-600">
                        View course 
                        <span className='pl-1'>
                          <img src={buttonArrow.src} className='w-3' alt="open-book" />
                        </span>
                      </button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-white text-black-600 p-3 rounded-lg shadow-md">
              <div className="flex justify-between items-center ">
                <div className="flex items-center justify-between w-full pt-1">
                  <div className="w-8 h-8 bg-purple-300 rounded-full flex items-center justify-center">
                    <img src={openBook.src} className="w-3" alt="open-book" />
                  </div>
                  <Link href="/courses/prince2-foundation-and-practitioner-certification" passHref>
                    <button className="flex items-center font-semibold px-2 py-1 rounded-xl border border-gray-950 text-xs text-black-600">
                      <span>View course</span>
                      <span className="pl-2">
                        <img src={buttonArrow.src} className="w-3" alt="button-arrow" />
                      </span>
                    </button>
                  </Link>
                </div>
              </div>
              <div className="flex items-center justify-between space-x-3 pt-1">
                <span className="font-bold text-md text-black-600 md:text-3xl pt-2">20% Discount</span>
                <p className='text-xs text-black-600 pt-2 text-end'>
                  On PRINCE2® Foundation and Practitioner certification.
                </p>
              </div>
            </div>
          </div>
        </div>
        <PartnersSection />
      </div>
    </section>
  );
};

export default Hero;
