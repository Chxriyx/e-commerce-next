import React from 'react';
import { FaTrophy, FaGraduationCap, FaBook, FaAward } from 'react-icons/fa';

interface KeyPoint {
  id: number;
  title: string;
  iconKey: string;
}

interface AcademicProgress {
  key_points: KeyPoint[];
  description: string;
}

interface Course {
  academic_progress: AcademicProgress;
}

interface AcademicProgressionProps {
  course: Course;
}

const iconMap = {
  trophy: FaTrophy,
  graduationCap: FaGraduationCap,
  book: FaBook,
  award: FaAward,
};

const AcademicProgression: React.FC<AcademicProgressionProps> = ({ course }) => {
  const { key_points, description } = course.academic_progress || { key_points: [], description: '' };

  if (key_points.length === 0) {
    return null;
  }

  return (
    <div className="academic-progression">
      <h2 className="text-base font-medium text-purple-800 uppercase">Academic progression</h2>
      <h1 className="text-lg sm:text-2xl font-semibold text-black-600 mt-3">
        Chart Your Path to Project Management Excellence
      </h1>
      <p className="mt-5 text-base font-normal text-gray-700 xl:w-3/4">
        {description}
      </p>
      <div className="mt-10">
        <div className="bg-purple-700 rounded-lg p-9">
          <div className="timeline-container">
            <ul className="space-y-4">
              {key_points.map((item) => {
                const IconComponent = iconMap[item.iconKey as keyof typeof iconMap];
                return (
                  <li key={item.id}>
                    <div className="bg-white p-4 rounded-lg grid">
                      {IconComponent && <IconComponent className="text-purple-800 bg-teal-600 p-2 rounded-lg text-4xl w-10 h-10" />}
                      <p className="text-sm sm:text-lg font-medium text-black-600 mt-4">
                        {item.title}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AcademicProgression;