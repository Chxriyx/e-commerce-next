import React from 'react';
import Image from 'next/image';
import AwardingImage from '@/public/images/AwardingImage.png';
import { CheckmarkIconPrimary } from '@/components/common/Icons';

interface Course {
  awarding_body: Array<{
    logo: string;
    paragraphs: string[];
    items: Array<{
      text: string;
    }>;
  }>;
}

interface AwardingBodyProps {
  course: Course;
}

const Awarding: React.FC<AwardingBodyProps> = ({ course }) => {
  // Check if awarding bodies are available
  const awardingBodies = course.awarding_body || [];
  
  // Return early if no awarding bodies
  if (!awardingBodies.length) {
    return null;
  }

  // Using the first awarding body for rendering
  const awardingBody = awardingBodies[0];

  return (
    <div>
      <div className="lg:grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 xl:col-span-7 4xl:col-span-9">
          <div>
            <h2 className="text-base font-medium text-purple-800 uppercase">AXELOS</h2>
            <h1 className="text-lg sm:text-2xl font-semibold text-black-600 mt-3">Awarding Organisation</h1>

            {awardingBody.paragraphs.map((paragraph, index) => (
              <div key={index} className="mt-6">
                <p className='text-black-600 font-normal text-base text-balance'>{paragraph}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5 xl:col-span-5 4xl:col-span-3 flex justify-center mt-10 lg:mt-0">
          <div className="bg-yellow-300 rounded-lg">
            <Image src={AwardingImage} alt='AwardingImage' className='AwardingImage' width={500} height={300} />
            <div className="relative">
              <Image
                src={awardingBody.logo}
                alt='Awarding body logo'
                width={150}
                height={200}
                className='absolute -mt-14 pl-5'
              />
            </div>
            <div className="p-5">
              <h6 className="text-base sm:text-xl font-semibold text-black-600">Key Benefits</h6>
              <ul className="mt-8 space-y-5">
                {awardingBody.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex gap-3">
                    <div>
                      <svg width="34" height="35" viewBox="0 0 34 35" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect y="0.816406" width="34" height="34" rx="17" fill="#FFEAD4" />
                        <path d="M25 11.8164L14 22.8164L9 17.8164" stroke="#FE8639" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                      </svg>
                    </div>
                    <p className="text-sm sm:text-base font-normal text-black-600">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Awarding;
