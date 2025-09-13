import React from 'react';
import Image from 'next/image';
import shapes from "@/public/images/shapes.png";

interface Course {
  certification: Array<{
    logo: string; // URL for external image
    description: string;
  }>;
}

interface CertificationProps {
  course: Course;
}

const Certification: React.FC<CertificationProps> = ({ course }) => {
  // Get the first certification or use default values if empty
  const certification = course.certification && course.certification.length > 0 
    ? course.certification[0] 
    : { logo: '', description: '' };

  // Return null if no valid certification is available
  if (!certification.logo && !certification.description) {
    return null;
  }

  return (
    <div>
      <div>
        <h2 className="text-base font-medium text-purple-800 uppercase">Achieve Your Professional Certifications</h2>
        <h1 className="text-lg sm:text-2xl font-semibold text-black-600 mt-3">Certifications</h1>
        <p className="mt-5 text-base font-normal text-gray-900 xl:w-3/4">
          {certification.description}
        </p>

        <div className="bg-purple-700 rounded-lg mt-10">
          <div className="py-6">
            <div className="flex justify-center relative">
              <Image 
                src={shapes} 
                alt='shapes' 
                className='px-12 mb-12 sm:px-0 h-[275px] sm:h-auto'
                width={400}
                height={400}
              />
              {certification.logo && (
                <Image
                  src={certification.logo}
                  alt='certificate'
                  className='absolute h-[290px] max-w-[190px] sm:h-auto sm:max-w-full' 
                  width={300}  
                  height={300}        
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certification;
