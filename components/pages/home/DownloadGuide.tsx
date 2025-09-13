'use client'
import React, { useState } from "react";
import GuideImage from "@/public/images/download-guide-section-image.png";
import DownloadArrow from "@/public/images/download-arrow.svg";
import dynamic from 'next/dynamic';

const BrochureModal = dynamic(() => import("../course/BrochureModal"), { ssr: false });

function DownloadGuide() {

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleModalToggle = () => {
    setIsModalOpen(!isModalOpen);
  };


  return (
    <div className="container max-w-7xl pt-20 lg:pt-[100px]">
      <div className="rounded-xl overflow-hidden bg-black-600 h-full">
        <div className="grid grid-cols-1 md:grid-cols-12 h-full">
          <div className="col-span-1 md:col-span-5 text-white px-8 py-10 md:py-2 md:px-12 flex flex-col justify-center">
            <h2 className="text-lg md:text-xl mb-4">Enhance Your Knowledge</h2>
            <p className="text-lg md:text-3xl max-w-md md:max-w-lg font-bold mb-6">
              Access free guides, templates, and whitepapers to support your PRINCE2® learning.
            </p>
            <button onClick={handleModalToggle} className="bg-white max-w-max text-black-600 py-3 px-4 rounded-lg font-semibold flex items-center">
              <p>Download for free</p>
              <img src={DownloadArrow.src} alt="" className="ml-2 w-5 h-5" />
            </button>
            {isModalOpen && (
              <BrochureModal isOpen={isModalOpen} onClose={handleModalToggle} brochureUrl={'https://s3.eu-west-2.amazonaws.com/prince2.org/brochures/prince2-foundation-brochure.pdf'} source={'Home page'} />
            )}
          </div>
          <div className="col-span-1 md:col-span-7 h-full">
            <img src={GuideImage.src} alt="" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default DownloadGuide;
