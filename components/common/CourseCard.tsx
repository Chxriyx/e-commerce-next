"use client";
import React, { useState, useEffect } from "react";
import Link from 'next/link';
import { UpArrow, CardDownArrow } from '@/components/common/Icons';
import { useCurrency } from './CurrencyContex';

type Tag = { icon: { src: string }; text: string };

interface CourseCardProps {
  title: string;
  price: number;
  originalPrice: number;
  image: { src: string };
  description: string;
  tags: Tag[];
  maxTags?: number;
  slug: string;
}

const CourseCard: React.FC<CourseCardProps> = ({
  title,
  price,
  originalPrice,
  image,
  description,
  tags,
  maxTags = 4,
  slug,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { currencySymbol, convertPrice } = useCurrency();


  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);
    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  const toggleExpanded = () => {
    if (isMobile) {
      setIsExpanded(!isExpanded);
    }
  };

  const visibleTags = tags.slice(0, maxTags);

  return (
    <div
      className="bg-white rounded-xl border border-gray-100 overflow-hidden relative h-[480px]"
      onMouseEnter={() => !isMobile && setIsExpanded(true)}
      onMouseLeave={() => !isMobile && setIsExpanded(false)}
    >
      <img src={image.src} alt={title} className="w-full object-cover h-[353px]" />
      {/* Hover-up part */}
      <div
        className={`absolute inset-0 bg-white p-4 flex flex-col justify-between transition-all duration-500 ease-in-out
          ${isExpanded ? "transform translate-y-0" : "translate-y-[calc(100%-10rem)] sm:translate-y-[calc(100%-8rem)]"}`}
        style={{ transitionDelay: isExpanded ? "0ms" : "10ms" }}
      >
        <div className="flex flex-col justify-between h-full">
          <div>
            <div className="flex justify-between text-black-900 items-center">
              <Link href={`/courses/${slug}`} className="block max-w-[75%]">
                <h3 className="font-bold text-lg text-black-900 mb-2 hover:underline">{title}</h3>
              </Link>
              <button onClick={toggleExpanded} className="focus:outline-none">
                {isExpanded ? (
                  <CardDownArrow fill="#000000" size={28} />
                ) : (
                  <UpArrow fill="#000000" size={28} />
                )}
              </button>
            </div>
            <div className="mt-2">
              <span className="font-bold text-2xl text-black-900 ">{currencySymbol}{convertPrice(price).toFixed(2)}</span>
              <span className="line-through ml-2 text-black-900 ">{currencySymbol}{convertPrice(originalPrice).toFixed(2)}</span>
            </div>
          </div>
          {/* Additional content that appears when expanded */}
          <div className={`mt-4 transition-opacity duration-300 ${isExpanded ? "opacity-100" : "opacity-0"}`}>
            <div className="mb-4">
              {visibleTags.map((tag, index) => (
                <div key={index} className="inline-flex items-center bg-ash-700 text-black rounded-full px-3 py-1 text-sm mr-3 mb-3">
                  <img src={tag.icon.src} alt="" className="h-4 w-4 mr-2" />
                  <span>{tag.text}</span>
                </div>
              ))}
            </div>
            <p className="text-black-900 text-sm mb-4">{description}</p>
            <p className="text-black-900 text-md mb-2">(Inc. VAT)</p>
            <Link href={`/courses/${slug}`} className="block w-full">
              <button className="w-full text-black py-2 px-4 rounded-md border border-white text-white bg-black-900 hover:bg-gray-200 transition-colors duration-300">
                Explore Course
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;