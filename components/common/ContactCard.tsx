"use client";
import React, { useState, useEffect } from 'react';
import { UpArrow, CardDownArrow } from '@/components/common/Icons';
import Image from 'next/image';

interface ContactCardProps {
    title: string;
    image: { src: string };
    description: string | JSX.Element; // Allow for dynamic JSX content
    tag: { icon: { src: string }; text: string | JSX.Element; };
}

const ContactCard: React.FC<ContactCardProps> = ({
    title,
    image,
    description,
    tag,
}) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkIfMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkIfMobile();
        window.addEventListener('resize', checkIfMobile);
        return () => window.removeEventListener('resize', checkIfMobile);
    }, []);

    const toggleExpanded = () => {
        if (isMobile) {
            setIsExpanded(!isExpanded);
        }
    };

    return (
        <div
            className="bg-white rounded-xl overflow-hidden relative h-[390px] border border-gray-100"
            onMouseEnter={() => !isMobile && setIsExpanded(true)}
            onMouseLeave={() => !isMobile && setIsExpanded(false)}
        >
            <Image
                src={image.src}
                alt={title}
                width={500}
                height={500}
                className="w-full object-cover"
            />

            <div
                className={`absolute inset-0 bg-white flex flex-col justify-between transition-all duration-500 ease-in-out
                    ${isExpanded ? 'transform translate-y-0' : 'translate-y-[calc(100%-10rem)]'}`}
                style={{ transitionDelay: isExpanded ? '0ms' : '100ms' }}
            >
                <div className="p-4">
                    <div className="flex justify-between items-center text-black-600">
                        <h3 className="font-bold text-lg">{title}</h3>
                        <button onClick={toggleExpanded} className="focus:outline-none hidden">
                            {isExpanded ? (
                                <CardDownArrow fill="#000000" size={28} />
                            ) : (
                                <UpArrow fill="#000000" size={28} />
                            )}
                        </button>
                    </div>
                    <div
                        className={`text-black-600 text-sm mt-4 overflow-hidden ${isExpanded ? '' : 'contactDescription'}`}
                    >
                        {description}
                    </div>
                    {/* <div className="flex items-center mt-7 cursor-pointer">
                        <span className="text-black-600 text-sm mr-3">{tag.text}</span>
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1.23869 9L16.7598 9" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M12.581 13.1778L16.7598 8.99906L12.581 4.82031" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div> */}
                </div>
            </div>
        </div>
    );
};

export default ContactCard;
