"use client";
import { StaticImageData } from 'next/image'; // Import StaticImageData
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/splide/dist/css/themes/splide-default.min.css';
import { Options } from '@splidejs/splide';
import NHS from '@/public/images/NHS.png';
import HSBC from '@/public/images/HSBC.png';
import TheIdenpendant from '@/public/images/TheIdenpendant.png';
import Jaguar from '@/public/images/Jaguar.png';
import RingCentral from '@/public/images/RingCentral.png';
import Deloitte from '@/public/images/Deloitte.png';
import SIEMENS from '@/public/images/SIEMENS.png';
import Oracle from '@/public/images/Oracle.png';
import BBC from '@/public/images/BBC.png';
import Barclays from '@/public/images/Barclays.png';
import AstonMartin from '@/public/images/AstonMartin.png';

// Update Partner interface to use StaticImageData
interface Partner {
  src: StaticImageData;
  alt: string;
}

const partners: Partner[] = [
  { src: NHS, alt: 'NHS' },
  { src: HSBC, alt: 'HSBC' },
  { src: TheIdenpendant, alt: 'The Idenpendant' },
  { src: Jaguar, alt: 'Jaguar' },
  { src: RingCentral, alt: 'RingCentral' },
  { src: Deloitte, alt: 'Deloitte' },
  { src: SIEMENS, alt: 'SIEMENS' },
  { src: Oracle, alt: 'Oracle' },
  { src: BBC, alt: 'BBC' },
  { src: Barclays, alt: 'Barclays' },
  { src: AstonMartin, alt: 'Aston Martin' },
];

const SplideOptions: Options = {
  type: 'loop',
  direction: 'ttb',
  height: '5.5rem',
  arrows: false,
  drag: false,
  focus: 'center',
  wheel: false,
  autoplay: true,
  speed: 1000,
  easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
  perPage: 1,
  perMove: 1,
  gap: '1rem',
  pagination: false,
  pauseOnHover: false,
  resetProgress: false,
};

const intervalOffsets = [0, 2000, 4000, 500];

const shuffleArray = (array: Partner[]) => {
  return [...array].sort(() => Math.random() - 0.5);
};

const getShuffledGroups = () => {
  const groupSize = Math.ceil(partners.length / 6);
  const shuffledPartners = shuffleArray(partners);
  return [
    shuffleArray(shuffledPartners.slice(0, groupSize)),
    shuffleArray(shuffledPartners.slice(groupSize, groupSize * 2)),
    shuffleArray(shuffledPartners.slice(groupSize * 2, groupSize * 3)),
    shuffleArray(shuffledPartners.slice(groupSize * 3)),
  ];
};

const Partners: React.FC = () => {
  const [partnerGroups, setPartnerGroups] = useState(getShuffledGroups());

  useEffect(() => {
    setPartnerGroups(getShuffledGroups());
    const reshuffleInterval = setInterval(() => {
      setPartnerGroups(getShuffledGroups());
    }, 30000);

    return () => clearInterval(reshuffleInterval);
  }, []);

  return (
    <div className=''>
      {/* <div className="hidden lg:grid grid-cols-1 lg:grid-cols-12 h-[100px]">
        <div className="col-span-1 lg:col-span-1 border-bottom"></div>
        <div className="col-span-1 lg:col-span-10 border-left border-bottom border-right"></div>
        <div className="col-span-1 lg:col-span-1 border-bottom"></div>
      </div> */}
      <div className="">
        
        <div className=" flex items-center justify-center border-bottom border-right">
          <p className="text-white text-center text-base sm:text-lg">
            We are Trusted by Over 900+ Companies and Millions of Learners Around the World 
          </p>
        </div>
        
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 h-auto mt-12">
        
        <div className="col-span-1 lg:col-span-12 border-left border-bottom border-right py-2">
          <div className="flex lg:grid grid-cols-1 lg:grid-cols-4 gap-4 justify-center">
            {partnerGroups.map((group, groupIndex) => (
              <div key={groupIndex} className={`lg:col-span-1 ${groupIndex > 1 ? 'hidden lg:block' : ''}`}>
                <Splide options={{ ...SplideOptions, interval: 3000 + intervalOffsets[groupIndex] }}>
                  {group.map((partner, idx) => (
                    <SplideSlide key={idx}>
                      <div className="flex my-2 mx-4 justify-center">
                        <Image
                          src={partner.src}
                          alt={partner.alt}
                          className="max-w-full h-auto"
                        />
                      </div>
                    </SplideSlide>
                  ))}
                </Splide>
              </div>
            ))}
          </div>
        </div>
       
      </div>
    </div>
  );
};

export default Partners;
