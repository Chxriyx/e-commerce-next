'use client';
import { StaticImageData } from 'next/image';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/splide/dist/css/themes/splide-default.min.css';
import { Options } from '@splidejs/splide';

// Importing colored images
import NHS from '@/public/images/NHS-colored.png';
import HSBC from '@/public/images/HSBC-colored.png';
import TheIdenpendant from '@/public/images/Idenpendant-colored.png';
import Jaguar from '@/public/images/Jaguar-colored.png';
import RingCentral from '@/public/images/RingCentral-colored.png';
import Deloitte from '@/public/images/Deloitte-colored.png';
import SIEMENS from '@/public/images/SIEMENS-colored.png';
import Oracle from '@/public/images/Oracle-colored.png';
import BBC from '@/public/images/BBC-colored.png';
import Barclays from '@/public/images/Barclays-colored.png';
import AstonMartin from '@/public/images/AstonMartin-colored.png';
import LandRover from '@/public/images/LandRover-colored.png';

interface Partner {
    src: StaticImageData;
    alt: string;
}

const partners: Partner[] = [
    { src: NHS, alt: 'NHS' },
    { src: HSBC, alt: 'HSBC' },
    { src: TheIdenpendant, alt: 'The Independent' },
    { src: Jaguar, alt: 'Jaguar' },
    { src: RingCentral, alt: 'RingCentral' },
    { src: Deloitte, alt: 'Deloitte' },
    { src: SIEMENS, alt: 'SIEMENS' },
    { src: Oracle, alt: 'Oracle' },
    { src: BBC, alt: 'BBC' },
    { src: Barclays, alt: 'Barclays' },
    { src: AstonMartin, alt: 'Aston Martin' },
    { src: LandRover, alt: 'Land Rover' },
];


const Partners = () => {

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

    // Function to shuffle an array
    const shuffleArray = (array: Partner[]) => {
        return [...array].sort(() => Math.random() - 0.5);
      };
    

    // Function to divide partners into groups and shuffle each group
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

    // State to hold shuffled partner groups for each Splide instance
    const [partnerGroups, setPartnerGroups] = useState(getShuffledGroups());

    useEffect(() => {
        // Update partner groups when the component mounts
        setPartnerGroups(getShuffledGroups());

        // Set up an interval to reshuffle partner groups every 30 seconds
        const reshuffleInterval = setInterval(() => {
            setPartnerGroups(getShuffledGroups());
        }, 30000);

        // Clean up the interval on component unmount
        return () => clearInterval(reshuffleInterval);
    }, []);

    return (
        <div className='mt-20'>
            <div className="bg-purple-700 py-10">
                <div className="container">
                    <div className="lg:grid grid-cols-1 lg:grid-cols-12 gap-10">
                        <div className="lg:col-span-5 xl:col-span-5 4xl:col-span-6">
                            <h6 className="text-base font-medium text-purple-800 uppercase">We Are Trusted by Over 900+ Companies and Learners Around the World </h6>
                            <h3 className='text-lg sm:text-3xl font-semibold text-black-600 mt-3'>Join the global community of professionals who trust Prince2.org</h3>
                        </div>
                        <div className="lg:col-span-7 xl:col-span-7 4xl:col-span-6 flex items-center mt-10 lg:mt-0">
                            <div className="flex lg:grid grid-cols-1 lg:grid-cols-4 gap-4 justify-center">
                                {partnerGroups.map((group, groupIndex) => (
                                    <div key={groupIndex} className={`lg:col-span-1 ${groupIndex > 1 ? 'hidden lg:block' : ''}`}>
                                        <Splide options={{ ...SplideOptions, interval: 3000 + intervalOffsets[groupIndex] }}>
                                            {group.map((partner, idx) => (
                                                <SplideSlide key={idx}>
                                                    <div className="flex justify-center">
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
            </div>
        </div>
    )
}

export default Partners