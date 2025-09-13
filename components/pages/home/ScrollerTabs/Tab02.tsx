"use client";
import React, { useState } from 'react';
import Image from 'next/image'
import tabImage from '@/public/images/tabImage2.png';
import CourseLanguageIcon from "@/public/images/course-languges.svg";
import GraduationCapIcon from "@/public/images/Graduation-Cap.svg";
import ClassroomIcon from "@/public/images/classroom-icon.svg";
import PriceTagIcon from "@/public/images/price-tag.svg";
import dynamic from 'next/dynamic';

const CommonEnquireModal = dynamic(() => import("@/components/common/EnquireModal"), { ssr: false });

function Tab01() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleModalToggle = () => {
    setIsModalOpen(!isModalOpen);
  };
  return (
    <div className="pt-10">
      <div className="rounded-xl overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="col-span-1 md:col-span-7 bg-yellow-100 text-black-900 p-8 flex flex-col relative">
            <h2 className="text-lg mb-4 text-black-600">What is PRINCE2 Agile®?</h2>
            <p className="text-xl md:text-4xl font-bold mb-6 z-[1] text-black-600">
              Merges Agile's flexibility with PRINCE2®'s structure for effective project management in dynamic settings.
            </p>
            <button onClick={handleModalToggle} className="bg-black-600 max-w-max text-white py-4 px-4 rounded-lg font-medium">
              Unlock More Details
            </button>
            {isModalOpen && (
              <CommonEnquireModal isOpen={isModalOpen} onClose={handleModalToggle} />
            )}
            <Image src={tabImage} alt='tabImage' className="hidden md:block absolute right-0 top-0" />

          </div>
          <div className="col-span-1 md:col-span-5 bg-yellow-200 py-12 px-8">
            <ul className="space-y-6">
              <li className="flex items-start">
                <img src={CourseLanguageIcon.src} alt="" className="mr-2" />
                <div className="ml-2">
                  <h3 className="text-lg font-semibold mb-4">Course Languages</h3>
                  <p className="text-xs">
                    Courses available in multiple languages for diverse learners, ensuring they understand and apply PRINCE2® principles effectively.
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <img src={PriceTagIcon.src} alt="" className="mr-2" />
                <div className="ml-2">
                  <h3 className="text-lg font-semibold mb-4">Pricing Details</h3>
                  <p className="text-xs">
                    Transparent pricing with various packages to suit different
                    budgets and needs. Choose the best option for you.
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <img src={GraduationCapIcon.src} alt="" className="mr-2" />
                <div className="ml-2">
                  <h3 className="text-lg font-semibold mb-4">
                    Accredited Training Providers
                  </h3>
                  <p className="text-xs">
                    All courses are delivered by accredited providers ensuring
                    high-quality education and recognized certification.
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <img src={ClassroomIcon.src} alt="" className="mr-2 mt-1" />
                <div className="ml-2">
                  <h3 className="text-lg font-semibold mb-4">
                    Course Medium Offered
                  </h3>
                  <p className="text-xs">
                    Flexible learning options: online and classroom-based courses.
                    Learn at your own pace or in a structured environment.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

  );
}

export default Tab01;
