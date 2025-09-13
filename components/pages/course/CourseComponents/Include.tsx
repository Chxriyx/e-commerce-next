import React from 'react';
import { Days, Certification, Hours, Material, Modules, Exam, Training, OfficalExam, Live } from '@/components/common/Icons';

interface Course {
  course_includes: Array<{
    icon: string;
    description: string;
  }>;
}

interface OutcomeProps {
  course: Course;
}

const iconComponents: { [key: string]: React.ComponentType } = {
  Days,
  Certification,
  Hours,
  Material,
  Modules,
  Exam,
  Training,
  OfficalExam,
  Live
};

const Outcome: React.FC<OutcomeProps> = ({ course }) => {
  const { course_includes } = course;

  if (!course_includes || course_includes.length === 0) {
    return null;
  }
  
  return (
    <div className=''>
      <div className="bg-purple-700 py-10 px-7 rounded-2xl">
        <h4 className='text-black-600 font-medium text-lg sm:text-2xl'>What's Included</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:gap-6 mt-10 mb-5">
          {course_includes.map((item, index) => {
            const IconComponent = iconComponents[item.icon];
            return (
              <div key={index} className="text-left mb-5">
                {IconComponent ? <IconComponent /> : null}
                <p className="text-black-600 font-normal text-base mt-2 md:mt-4">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Outcome;