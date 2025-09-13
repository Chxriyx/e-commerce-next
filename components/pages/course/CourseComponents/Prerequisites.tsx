import React from 'react';
import { CheckmarkIcon } from '@/components/common/Icons';
import EntryRequirementImage from "@/public/images/EntryRequirementImage.png";
import requireImage from "@/public/images/requireImage.png";

interface Course {
  entry_requirements?: Array<{
    key_point: string;
  }> | null;
}

interface PrerequisitesProps {
  course: Course;
}

const Requisites: React.FC<PrerequisitesProps> = ({ course }) => {
  // Check if entry_requirements is defined and has elements
  if (!course.entry_requirements || course.entry_requirements.length === 0) {
    return null; // Hide the section if entry_requirements is empty or null
  }

  return (
    <div className=''>
      <div
        className='EntryRequirement flex items-center rounded-lg relative'
        style={{ backgroundImage: `url(${EntryRequirementImage.src})` }}
      >
        <div className="w-full xl:w-[70%] p-6 md:p-0 md:pl-6">
          <p className='text-base font-medium text-black-600'>Entry Requirements</p>
          <h2 className='text-lg sm:text-2xl font-semibold text-black-600 mt-3'>Course Prerequisites</h2>
          <div className="mt-7">
            {course.entry_requirements.map((requirement, index) => (
              <div key={index} className="flex gap-2 items-baseline mb-2">
                <div className="">
                  <CheckmarkIcon />
                </div>
                <p className="text-sm sm:text-base font-normal text-black-600">{requirement.key_point}</p>
              </div>
            ))}
          </div>
        </div>
        <img src={requireImage.src} className='mt-5 hidden md:block' alt="requireImage" />
      </div>
    </div>
  );
}

export default Requisites;
