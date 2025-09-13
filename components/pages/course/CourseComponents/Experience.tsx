import React from 'react';
import { CheckmarkIcon } from '@/components/common/Icons';

interface Course {
  experience_section: Array<{
    title: string;
    paragraphs: string[];
    items: Array<{
      text: string;
    }>;
  }>;
}

interface ExperienceProps {
  course: Course;
}

const Experience: React.FC<ExperienceProps> = ({ course }) => {
    const { experience_section } = course;

    if (!experience_section || experience_section.length === 0) {
        return null;
    }

    return (
        <div className=''>
            {experience_section.map((section, sectionIndex) => (
                <div key={sectionIndex}>
                    <h4 className='text-black-600 font-medium text-lg sm:text-2xl'>{section.title}</h4>
                    {section.paragraphs.map((paragraph, paraIndex) => (
                        <div key={paraIndex} className="mt-10">
                            <p className='text-black-600 font-normal text-base sm:text-lg'>{paragraph}</p>
                        </div>
                    ))}
                    <div className="mt-9">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mt-10 mb-5">
                            {section.items.map((item, itemIndex) => (
                                <div key={itemIndex} className="flex gap-2 items-baseline">
                                    <div className="">
                                        <CheckmarkIcon />
                                    </div>
                                    <p className="text-sm sm:text-base font-normal text-black-600">
                                        {item.text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Experience;