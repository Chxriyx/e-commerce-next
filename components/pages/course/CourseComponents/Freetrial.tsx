'use client'
import Image from 'next/image'
import cardImage from '@/public/images/cardImage.png'
import members from '@/public/images/members.png'
import { CheckmarkIcon } from '@/components/common/Icons'
import React, { useState } from 'react';
import FreeTrialEnquireModal from './FreeTrialEnquireModal'

interface Item {
    text: string;
}

interface FreeTrialProps {
    course: {
        title: string;
    }
}

const Freetrial: React.FC<FreeTrialProps> = ({ course }) => {
    const items: Item[] = [
        { text: "Interactive games to master concepts." },
        { text: "Simulated project scenarios." },
        { text: "Real-time progress tracking." },
        { text: "Learn at your own pace." },
    ];

    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleModalToggle = () => {
        setIsModalOpen(!isModalOpen);
    };

    return (
        <div className=''>
            <div className="">
                <div className="bg-purple-700 rounded-lg">
                    <div className="py-12 sm:py-16 px-7">
                        <div className="lg:grid grid-cols-1 lg:grid-cols-12 gap-4">
                            <div className="lg:col-span-7 xl:col-span-8 4xl:col-span-9">
                                <div className="flex flex-col justify-center">
                                    <h2 className="text-lg sm:text-2xl font-semibold text-gray-600">
                                        Try PRINCE2® 7 Practitioner Free for 7 Days
                                    </h2>
                                    <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 xl:grid-cols-2 gap-x-6 gap-y-5 mt-8">
                                        {items.map((item, index) => (
                                            <div key={index} className="flex gap-2 items-baseline">
                                                <div className="">
                                                    <CheckmarkIcon />
                                                </div>
                                                <p className="text-sm sm:text-base font-normal text-gray-600">
                                                    {item.text}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-8 lg:flex items-center gap-5">
                                        <Image src={members} alt='members' />
                                        <p className="text-sm sm:text-lg font-normal text-black-600 mt-3 lg:mt-0">92% of learners recommend this course</p>
                                    </div>
                                    {/* Changed from <a> to <button> */}
                                    <button onClick={handleModalToggle} className="mt-5 inline-flex items-center gap-3 p-2.5 rounded-md bg-black-600 py-2 text-sm sm:text-lg font-medium text-white w-max">
                                        Start Your Free Trial Now
                                        <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M5 12.957H19" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                            <path d="M12 5.95703L19 12.957L12 19.957" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        </svg>
                                    </button>
                                    {isModalOpen && (
                                        <FreeTrialEnquireModal isOpen={isModalOpen} onClose={handleModalToggle} course={course} />
                                    )}
                                </div>
                            </div>
                            <div className="lg:col-span-5 xl:col-span-4 4xl:col-span-3 justify-center hidden lg:flex">
                                <div className="flex items-center justify-center">
                                    <Image src={cardImage} alt='cardImage' width={200} height={200} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Freetrial;
