import React from 'react';
import Image from 'next/image';
import tutorImage from '@/public/images/tutorImage.png';

interface Course {
  tutor: Array<{
    tutor_image: string;
    paragraph: string;
    tutor_name: string;
    tutor_specializations: string;
  }>;
}

interface TutorProps {
  course: Course;
}

const Tutor: React.FC<TutorProps> = ({ course }) => {  
  // Get the first tutor or use default values if empty
  const tutor = course.tutor && course.tutor.length > 0 
    ? course.tutor[0] 
    : { tutor_image: '', paragraph: '', tutor_name: '', tutor_specializations: '' };

  // Return null if no valid tutor is available
  if (!tutor.tutor_image && !tutor.paragraph && !tutor.tutor_name && !tutor.tutor_specializations) {
    return null;
  }

  return (
    <div>
      <div className="lg:grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-6 xl:col-span-8 4xl:col-span-9">
          <div>
            <h2 className="text-base font-medium text-purple-800 uppercase">Meet your tutor</h2>
            <h1 className="text-lg sm:text-2xl font-semibold text-black-600 mt-3">Expert Guidance in Project Management</h1>

            <div className="mt-12">
              <p className='text-black-600 font-normal text-base text-balance'>{tutor.paragraph}</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 xl:col-span-4 4xl:col-span-3 justify-center flex mt-10 lg:mt-0">
          <div className="tutorCard">
            <div className="relative flex justify-center">
              <Image className='tutorImg' src={tutor.tutor_image} alt='tutor background' width={300} height={300} />               
            </div>
            <div className="mt-4">
              <h6 className='text-base sm:text-lg font-medium text-black-600'>{tutor.tutor_name}</h6>
              <p className='mt-2 text-sm font-medium text-gray-350'>{tutor.tutor_specializations}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Tutor;
