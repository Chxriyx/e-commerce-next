import React from 'react';

interface Course {
  course_overview: {
    title: string;
    paragraphs: string[];
  };
}

interface OverviewProps {
  course: Course;
}

const Overview: React.FC<OverviewProps> = ({ course }) => {
  const { course_overview } = course;

  if (!course_overview || !course_overview.title || !course_overview.paragraphs.length) {
    return null;
  }

  // console.log('course_overview', course_overview);

  return (
    <div className="overview-container">
      <h4 className="text-black-600 font-medium text-lg sm:text-2xl">
        {course_overview.title}
      </h4>

      {course_overview.paragraphs.map((paragraph, index) => (
        <div key={index} className="mt-10">
          <p className="text-black-600 font-normal text-base sm:text-lg">
            {paragraph}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Overview;