import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import supabase from '@/utils/supabase';
import Agile from '@/public/images/Agile.svg';
import prince2 from '@/public/images/prince2.svg';

interface Course {
  title: string;
  slug: string;
  category_id: number;
  status: boolean;
  order_id: number;
}

interface MenuItem {
  title: string;
  icon: string;
  categoryId: number;
}

const CoursesMenu: React.FC = () => {
  const [isHovering, setIsHovering] = useState<boolean>(false);
  const [activeMainIndex, setActiveMainIndex] = useState<number>(0);
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    const { data, error } = await supabase
      .from('courses')
      .select('title, slug, category_id, status, order_id')
      .is('status', true)
      .order('order_id', { ascending: true });

    if (error) {
      console.error('Error fetching courses:', error);
    } else {
      setCourses(data as Course[]);
    }
  };

  const menuItems: MenuItem[] = [
    {
      title: 'PRINCE2®',
      icon: prince2,
      categoryId: 1,
    },
    {
      title: 'PRINCE2® Agile',
      icon: Agile,
      categoryId: 2,
    },
  ];

  useEffect(() => {
    if (isHovering) {
      setActiveMainIndex(0);
    }
  }, [isHovering]);

  return (
    <div
      className="hoverable relative inline-block py-6"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => {
        setIsHovering(false);
        setActiveMainIndex(0);
      }}
    >
      <button
        type="button"
        className="inline-flex justify-center whitespace-nowrap w-full rounded-full border border-gray-300 shadow-sm px-6 py-3 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all duration-300 ease-in-out"
      >
        Explore Courses
      </button>
      <div
        className={`mega-menu absolute left-0 top-full w-screen max-w-4xl rounded-md shadow-lg bg-white mt-3 z-50 transition-all duration-300 ease-in-out ${isHovering ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
      >
        <div className="flex">
          <div className="w-1/3 border-r border-r-ash-500 p-6 h-[300px]">
            <h3 className="text-lg font-semibold mb-4 border-b border-b-ash-500 pb-3">Explore Courses</h3>
            {menuItems.map((item, index) => (
              <div
                key={index}
                className={`flex items-center p-2 cursor-pointer rounded-md ${activeMainIndex === index ? 'bg-purple-100 text-purple-700' : ''}`}
                onMouseEnter={() => setActiveMainIndex(index)}
              >
                <div className="">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    className="w-10 h-10 mr-2"
                  />
                </div>
                <span className='text-black-600 text-base font-normal'>{item.title}</span>
              </div>
            ))}
          </div>
          <div className="w-2/3 p-6">
            <h3 className="text-lg font-semibold mb-4 border-b border-b-ash-500 pb-3">
              {menuItems[activeMainIndex].title}
            </h3>
            {courses
              .filter(course => course.category_id === menuItems[activeMainIndex].categoryId)
              .map((course, index) => (
                <Link
                  key={index}
                  href={`/courses/${course.slug}`}
                  className="block py-2 px-4 text-base font-normal text-black-600 hover:bg-purple-300 hover:text-white rounded-md"
                  onClick={() => setIsHovering(false)} // Close the menu on click
                >
                  {course.title}
                </Link>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursesMenu;
