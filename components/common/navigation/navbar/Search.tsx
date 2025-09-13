'use client';
import { Button, Input } from '@nextui-org/react';
import React, { useEffect, useState, useRef } from 'react';
import { SearchIcon } from '@/components/common/Icons';
import supabase from '@/utils/supabase';
import Image from 'next/image';
import { Certificate } from 'crypto';

interface SliderData {
  id: string;
  createdAt: string;
  updatedAt: string;
  cards: any[];
  title: string;
  sub_title: string;
  regular_price: number;
  sale_price: number;
  product_id: string;
  description: string;
}
interface Course {
  course_overview: {
    title: string;
    paragraphs: string[];
  };
  course_includes: Array<{
    description: string;
  }>;
  experience_section: Array<{
    title: string;
    paragraphs: string[];
    items: any[];
  }>;
  entry_requirements: Array<{
    key_point: string;
  }>;
  awarding_body: Array<{
    items: any[];
    paragraphs: any[];
  }>;
  certification: Array<{
    description: string;
  }>;
  tutor: Array<{
    paragraph: string;
    tutor_name: string;
    tutor_specializations: string;
  }>;
  academic_progress: {
    key_points: any[];
    description: string;
  };
  faqs: Array<{
    title: string;
    details: string;
  }>;
  curriculum: Array<{
    module_no: string;
    module_title?: string;
    details?: any[];
  }>;
  method_of_assesment: {
    title: string;
    header: string;
    time: string;
    exam_type: string;
    pass_mark: string;
    no_questions: string;
  };
  sub_title: string;
  regular_price: number;
  sale_price: number;
  slug: string;
  offer_percentage: number;
  title: string;
  image_url: string;
}

const Search = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [courses, setCourses] = useState<Course[]>([]);

  const searchRef = useRef<HTMLDivElement>(null); // Create a ref for the search container

  const toggleSearch = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleScroll = () => {
      if (isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('scroll', handleScroll);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isOpen]);

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const fetchCourses = async () => {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .is('status', true)
      .order('order_id', { ascending: true });
    if (error) {
      console.error('Error fetching courses:', error);
    } else {
      setCourses(data as Course[]);
    }
  };

  const highlightText = (text: string, highlight: string) => {
    if (!highlight.trim()) return text;
    const regex = new RegExp(`(${highlight})`, 'gi');
    return text.replace(regex, (match) => `<mark>${match}</mark>`);
  };

  const getSearchableContent = (course: Course) => {
    return {
      title: course.title.toLowerCase(),
      sub_title: course.sub_title.toLowerCase(),
      overviewParagraphs: course.course_overview?.paragraphs?.join(' ').toLowerCase() || '',
      includeDescriptions: course.course_includes?.map((include) => include.description.toLowerCase()).join(' ') || '',
      experienceSectionTitles: course.experience_section?.map((section) => section.title.toLowerCase()).join(' ') || '',
      experienceSectionParagraphs: course.experience_section?.map((section) => section.paragraphs.join(' ').toLowerCase()).join(' ') || '',
      experienceSectionItems: course.experience_section?.map((section) => section.items.map((item) => item.text.toLowerCase()).join(' ')).join(' ') || '',
      entryRequirements: course.entry_requirements?.map((requirement) => requirement.key_point.toLowerCase()).join(' ') || '',
      awardingBodyItems: course.awarding_body?.map((body) => body.items.map((item) => item.text.toLowerCase()).join(' ')).join(' ') || '',
      awardingBodyParagraphs: course.awarding_body?.map((body) => body.paragraphs.join(' ').toLowerCase()).join(' ') || '',
      CertificationDescription: course.certification?.map((certification) => certification.description.toLowerCase()).join(' ') || '',
      TutorParagraph: course.tutor?.map((tutor) => tutor.paragraph.toLowerCase()).join(' ') || '',
      TutorName: course.tutor?.map((tutor) => tutor.tutor_name.toLowerCase()).join(' ') || '',
      TutorSpecialization: course.tutor?.map((tutor) => tutor.tutor_specializations.toLowerCase()).join(' ') || '',
      academicProgressionKeyPointsTitles: course.academic_progress?.key_points?.map((keyPoint) => keyPoint.title.toLowerCase()).join(' ') || '',
      faqTitles: course.faqs?.map((faq) => faq.title.toLowerCase()).join(' ') || '',
      faqDetails: course.faqs?.map((faq) => faq.details.toLowerCase()).join(' ') || '',
      curriculumModuleTitles: course.curriculum?.map((module) => module.module_title?.toLowerCase()).join(' ') || '',
      curriculumDetailsTexts: course.curriculum?.map((module) => module.details?.map((detail) => detail.text.toLowerCase()).join(' ')).join(' ') || '',
      methodOfAssessmentTimes: course.method_of_assesment?.time.toLowerCase() || '',
      methodOfAssessmentTitle: course.method_of_assesment?.title.toLowerCase() || '',
      methodOfAssessmentHeader: course.method_of_assesment?.header.toLowerCase() || '',
      methodOfAssessmentExamType: course.method_of_assesment?.exam_type.toLowerCase() || '',
      methodOfAssessmentPassMark: course.method_of_assesment?.pass_mark.toLowerCase() || '',
      methodOfAssessmentNoQuestions: course.method_of_assesment?.no_questions.toLowerCase() || '',
    };
  };

 
    const filteredCourses = (() => {
      // First, filter by title only
      const titleMatches = courses.filter((course) => {
        const content = getSearchableContent(course);
        return content.title.includes(searchText.toLowerCase());
      });

      // If title matches are found, return them
      if (titleMatches.length > 0) {
        return titleMatches;
      }

      // If no title matches, filter by other fields
      const otherMatches = courses.filter((course) => {
        const content = getSearchableContent(course);
        return (
          content.sub_title.includes(searchText.toLowerCase()) ||
          content.overviewParagraphs.includes(searchText.toLowerCase()) ||
          content.includeDescriptions.includes(searchText.toLowerCase()) ||
          content.experienceSectionTitles.includes(searchText.toLowerCase()) ||
          content.experienceSectionParagraphs.includes(searchText.toLowerCase()) ||
          content.experienceSectionItems.includes(searchText.toLowerCase()) ||
          content.entryRequirements.includes(searchText.toLowerCase()) ||
          content.awardingBodyItems.includes(searchText.toLowerCase()) ||
          content.awardingBodyParagraphs.includes(searchText.toLowerCase()) ||
          content.CertificationDescription.includes(searchText.toLowerCase()) ||
          content.TutorParagraph.includes(searchText.toLowerCase()) ||
          content.TutorName.includes(searchText.toLowerCase()) ||
          content.TutorSpecialization.includes(searchText.toLowerCase()) ||
          content.academicProgressionKeyPointsTitles.includes(searchText.toLowerCase()) ||
          content.faqTitles.includes(searchText.toLowerCase()) ||
          content.faqDetails.includes(searchText.toLowerCase()) ||
          content.curriculumModuleTitles.includes(searchText.toLowerCase()) ||
          content.curriculumDetailsTexts.includes(searchText.toLowerCase()) ||
          content.methodOfAssessmentTimes.includes(searchText.toLowerCase()) ||
          content.methodOfAssessmentTitle.includes(searchText.toLowerCase()) ||
          content.methodOfAssessmentHeader.includes(searchText.toLowerCase()) ||
          content.methodOfAssessmentExamType.includes(searchText.toLowerCase()) ||
          content.methodOfAssessmentPassMark.includes(searchText.toLowerCase()) ||
          content.methodOfAssessmentNoQuestions.includes(searchText.toLowerCase())
        );
      });

      // Return the results (title matches first if found, otherwise the other field matches)
      return otherMatches;
    })();

  
  return (
    <div ref={searchRef} className="search-container relative inline-block py-6 w-full mr-2 "> {/* Assign the ref here */}
      {!isOpen && (<Button
        isIconOnly
        aria-label="Search"
        radius="full"
        variant="bordered"
        onClick={toggleSearch}
      >
        <SearchIcon />
      </Button>)}
      <div className={` search-input-container  ${isOpen ? 'open !w-full' : ''}`}>
        <div className="flex items-center bg-white  border rounded-lg border-gray-300 shadow-sm px-3  ">
          <SearchIcon className="my-auto ml-3" />
          <input
            className='w-full p-3'
            placeholder="Search..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onBlur={() => setIsOpen(false)}
          />
        </div>
      </div>
      <div
        className={`mega-menu absolute left-0 top-20 w-[36rem] border border border-gray-300 shadow-md rounded-lg bg-white z-11 transition-all duration-300 ease-in-out max-h-screen overflow-scroll ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
      >
        <div className="flex flex-col p-3">
          <div className='text-black-600 font-medium p-3'>Most Searched Courses</div>
          {filteredCourses.length === 0 ? (
            <div className="p-5">No courses found</div>
          ) : (
            filteredCourses.slice(0, 4).map((course) => {
              const content = getSearchableContent(course);
              const matchesInOtherFields =
                content.sub_title.includes(searchText.toLowerCase()) ||
                content.overviewParagraphs.includes(searchText.toLowerCase()) ||
                content.includeDescriptions.includes(searchText.toLowerCase()) ||
                content.experienceSectionTitles.includes(searchText.toLowerCase()) ||
                content.experienceSectionParagraphs.includes(searchText.toLowerCase()) ||
                content.experienceSectionItems.includes(searchText.toLowerCase()) ||
                content.entryRequirements.includes(searchText.toLowerCase()) ||
                content.awardingBodyItems.includes(searchText.toLowerCase()) ||
                content.awardingBodyParagraphs.includes(searchText.toLowerCase()) ||
                content.CertificationDescription.includes(searchText.toLowerCase()) ||
                content.TutorParagraph.includes(searchText.toLowerCase()) ||
                content.TutorName.includes(searchText.toLowerCase()) ||
                content.TutorSpecialization.includes(searchText.toLowerCase()) ||
                content.academicProgressionKeyPointsTitles.includes(searchText.toLowerCase()) ||
                content.faqTitles.includes(searchText.toLowerCase()) ||
                content.faqDetails.includes(searchText.toLowerCase()) ||
                content.curriculumModuleTitles.includes(searchText.toLowerCase()) ||
                content.curriculumDetailsTexts.includes(searchText.toLowerCase()) ||
                content.methodOfAssessmentTimes.includes(searchText.toLowerCase()) ||
                content.methodOfAssessmentTitle.includes(searchText.toLowerCase()) ||
                content.methodOfAssessmentHeader.includes(searchText.toLowerCase()) ||
                content.methodOfAssessmentExamType.includes(searchText.toLowerCase()) ||
                content.methodOfAssessmentPassMark.includes(searchText.toLowerCase()) ||
                content.methodOfAssessmentNoQuestions.includes(searchText.toLowerCase());

              return (


                <div key={course.slug} className="pt-5 px-5">
                  {matchesInOtherFields && (
                    <>
                      <a href={`${process.env.NEXT_PUBLIC_SITE_URL}/courses/${course.slug}`}>
                        <div className="flex items-center ">
                          <Image
                            src={course.image_url}
                            alt={course.title}
                            width={50}
                            height={50}
                            className="w-12 mr-2 rounded-lg"
                          />

                          <div
                            dangerouslySetInnerHTML={{
                              __html: highlightText(course.title, searchText),
                            }}
                          ></div>
                        </div>
                      </a>

                    </>
                  )}
                </div>
              );

            })
          )}
        </div>
      </div>
    </div>
  );
};

export default Search;
