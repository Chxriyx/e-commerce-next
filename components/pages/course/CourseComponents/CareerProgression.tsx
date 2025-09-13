import React, { useState, useEffect, useRef } from 'react';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
import { useCurrency } from '@/components/common/CurrencyContex';

interface CareerProgression {
  id: number;
  salary_avg: number;
  salary_max: number;
  salary_min: number;
  job_demand_increase: number;
  job_demand_description: string;
}

interface Course {
  career_progression: Record<string, CareerProgression> | null;
}

interface CourseCardSectionProps {
  course: Course;
}

const CourseCardSection: React.FC<CourseCardSectionProps> = ({ course }) => {
  const categorySplideRef = useRef<Splide>(null);
  const { currencySymbol, convertPrice } = useCurrency();


  if (!course.career_progression || Object.keys(course.career_progression).length === 0) {
    return null; // Don't render the section if career_progression is null or empty
  }

  const [state, setState] = useState({
    hasStarted: false,
    isAtEnd: false,
    activeCategory: Object.keys(course.career_progression)[0] || '', // Default to the first key
  });

  // Convert career_progression object to array
  const categories = Object.entries(course.career_progression).map(([name, details]) => ({
    name,
    ...details,
  }));

  useEffect(() => {
    const updateButtons = () => {
      const splide = categorySplideRef.current?.splide;
      if (splide) {
        const currentIndex = splide.index;
        const totalSlides = splide.length - (splide.options.perPage as number || 1);
        setState((prevState) => ({
          ...prevState,
          isAtEnd: currentIndex >= totalSlides,
          hasStarted: currentIndex > 0,
        }));
      }
    };

    const splideInstance = categorySplideRef.current?.splide;
    splideInstance?.on('moved', updateButtons);
    updateButtons();
  }, []);

  const handleCategoryClick = (categoryName: string) => {
    setState((prevState) => ({ ...prevState, activeCategory: categoryName }));
  };

  const categorySplideOptions = {
    type: 'slide',
    autoWidth: true,
    autoplay: false,
    trimSpace: true,
    arrows: false,
    pagination: false,
    gap: '1rem',
    perMove: 1,
  };

  const activeCategory = categories.find((category) => category.name === state.activeCategory);

  return (
    <section className="coursecard-section">
      <div className="">
        <div>
          <h2 className="text-base font-medium text-purple-800 uppercase">Career progression</h2>
          <h1 className="text-lg sm:text-2xl font-semibold text-black-600 mt-3">Elevate Your Career with PRINCE2®</h1>
          <p className="mt-5 text-base font-normal text-gray-900 xl:w-3/4">
            A globally recognized credential enhancing project management expertise and career prospects across diverse industries.
          </p>
          <div className="mt-10">
            <div className='bg-purple-700 rounded-lg p-5 lg:p-9'>
              <div>
                <div className="relative mx-auto">
                  <div className="relative">
                    <Splide options={categorySplideOptions} ref={categorySplideRef}>
                      {categories.map((category, index) => (
                        <SplideSlide key={index}>
                          <div className="my-3 lg:my-5 flex justify-center w-full">
                            <div
                              className={`text-base border-black-600 font-medium rounded-md w-full text-center py-2.5 px-5 border cursor-pointer text-nowrap overflow-hidden ${
                                state.activeCategory === category.name
                                  ? 'text-black-600 bg-white '
                                  : 'text-black-600 bg-transparent'
                              }`}
                              onClick={() => handleCategoryClick(category.name)}
                            >
                              {category.name}
                            </div>
                          </div>
                        </SplideSlide>
                      ))}
                    </Splide>
                  </div>
                </div>
              </div>
              <div className="mt-10 chartwrapper">
                <div className="grid md:flex justify-between gap-3">
                  <div className="md:w-1/2 p-4 bg-white rounded-lg">
                    <h3 className="text-base font-semibold text-black-600">Annual Salary Range</h3>
                    <div className="flex justify-between items-end mt-20 h-32">
                      <div className="text-center w-20">
                        <div className="bg-purple-250 h-12 w-auto"></div>
                        <p className="text-black-600 mt-2">Min</p>
                        <p className="text-black-600 font-bold">{currencySymbol}{convertPrice(activeCategory?.salary_min ?? 0).toLocaleString()}K /yr</p>
                      </div>
                      <div className="text-center w-20">
                        <div className="bg-purple-150 h-20 w-auto"></div>
                        <p className="text-black-600 mt-2">Average</p>
                        <p className="text-black-600 font-bold">{currencySymbol}{convertPrice(activeCategory?.salary_avg ?? 0).toLocaleString()}K /yr</p>
                      </div>
                      <div className="text-center w-20">
                        <div className="bg-purple-250 h-32 w-auto"></div>
                        <p className="text-black-600 mt-2">Max</p>
                        <p className="text-black-600 font-bold">{currencySymbol}{convertPrice(activeCategory?.salary_max ?? 0).toLocaleString()}K /yr</p>
                      </div>
                    </div>
                  </div>
                  <div className="md:w-1/2 p-4 bg-white rounded-lg">
                    <h3 className="text-base font-semibold text-black-600">Job Demand</h3>
                    <div className="mt-10">
                      <svg width="43" height="43" viewBox="0 0 43 43" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="0.943359" y="0.132812" width="42" height="42" rx="4" fill="#CABCF6" />
                        <path d="M32.1578 14.6328H11.7283C10.7026 14.6328 9.87109 15.4643 9.87109 16.49V31.3478C9.87109 32.3736 10.7026 33.205 11.7283 33.205H32.1578C33.1835 33.205 34.015 32.3736 34.015 31.3478V16.49C34.015 15.4643 33.1835 14.6328 32.1578 14.6328Z" fill="#E1DAFA" />
                        <path d="M32.1578 14.6328H11.7283C10.7026 14.6328 9.87109 15.4643 9.87109 16.49V31.3478C9.87109 32.3736 10.7026 33.205 11.7283 33.205H32.1578C33.1835 33.205 34.015 32.3736 34.015 31.3478V16.49C34.015 15.4643 33.1835 14.6328 32.1578 14.6328Z" stroke="#8743E4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M18.2283 9.06055H25.6572C26.1498 9.06055 26.6222 9.25622 26.9705 9.60451C27.3187 9.95281 27.5144 10.4252 27.5144 10.9178V14.6322H16.3711V10.9178C16.3711 10.4252 16.5668 9.95281 16.9151 9.60451C17.2634 9.25622 17.7357 9.06055 18.2283 9.06055Z" stroke="#8743E4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M15.4424 21.1328H28.4429" stroke="#8743E4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M15.4424 26.7051H28.4429" stroke="#8743E4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div className="mt-4">
                      <p className="text-base font-semibold text-black-600">{activeCategory?.job_demand_increase}%</p>
                      <p className="text-xs font-normal text-gray-900">{activeCategory?.job_demand_description}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseCardSection;
