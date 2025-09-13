import React, { useState, useEffect } from 'react';
import { Search } from '@/components/common/Icons';
import supabase from '@/utils/supabase';
import Image from 'next/image';

interface Course {
  slug: string;
  title: string;
  sub_title: string;
  image_url: string;
  course_overview?: {
    paragraphs: string[];
  };
  course_includes?: Array<{
    description: string;
  }>;
  experience_section?: Array<{
    title: string;
    paragraphs: string[];
    items: Array<{ text: string }>;
  }>;
  entry_requirements?: Array<{
    key_point: string;
  }>;
  awarding_body?: Array<{
    items: Array<{ text: string }>;
    paragraphs: string[];
  }>;
  certification?: Array<{
    description: string;
  }>;
  tutor?: Array<{
    paragraph: string;
    tutor_name: string;
    tutor_specializations: string;
  }>;
  academic_progress?: {
    key_points: Array<{ title: string }>;
  };
  faqs?: Array<{
    title: string;
    details: string;
  }>;
  curriculum?: Array<{
    module_title?: string;
    details?: Array<{ text: string }>;
  }>;
  method_of_assesment?: {
    time: string;
    title: string;
    header: string;
    exam_type: string;
    pass_mark: string;
    no_questions: string;
  };
}

const MobileSearch = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchText, setSearchText] = useState('');
    const [courses, setCourses] = useState<Course[]>([]);

    const toggleDrawer = () => {
        setIsOpen(!isOpen);
    };

    useEffect(() => {
        fetchCourses();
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
            certificationDescription: course.certification?.map((cert) => cert.description.toLowerCase()).join(' ') || '',
            tutorParagraph: course.tutor?.map((t) => t.paragraph.toLowerCase()).join(' ') || '',
            tutorName: course.tutor?.map((t) => t.tutor_name.toLowerCase()).join(' ') || '',
            tutorSpecialization: course.tutor?.map((t) => t.tutor_specializations.toLowerCase()).join(' ') || '',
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

    const highlightText = (text: string, highlight: string) => {
        if (!highlight.trim()) return text;
        const regex = new RegExp(`(${highlight})`, 'gi');
        return text.replace(regex, (match) => `<mark>${match}</mark>`);
    };

    const filteredCourses = courses.filter((course) => {
        const content = getSearchableContent(course);
        const searchLower = searchText.toLowerCase();
        return Object.values(content).some(value => value.includes(searchLower));
    });

    return (
        <div className="relative">
            <div className="p-4 cursor-pointer" onClick={toggleDrawer}>
                <Search/>
            </div>
            <div
                className={`fixed left-0 right-0 h-full bg-white shadow-md transition-all duration-500 ease-in-out z-10 ${isOpen ? 'top-0' : '-top-full'
                    }`}
            >
                <div className="px-4 sm:px-10 py-8">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-semibold">Search</h2>
                        <button onClick={toggleDrawer} className="text-gray-500">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search size={20} fill="#6B7280" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search"
                            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                        />
                    </div>
                    <div className="mt-4 max-h-96 overflow-y-auto">
                        {filteredCourses.length === 0 ? (
                            <div className="p-3">No courses found</div>
                        ) : (
                            filteredCourses.map((course) => (
                                <div key={course.slug} className="py-3">
                                    <a href={`${process.env.NEXT_PUBLIC_SITE_URL}/courses/${course.slug}`}>
                                        <div className="flex items-center">
                                            <Image
                                                src={course.image_url}
                                                alt={course.title}
                                                width={40}
                                                height={40}
                                                className="w-10 h-10 mr-2 rounded-lg"
                                            />
                                            <div>
                                                <div
                                                    dangerouslySetInnerHTML={{
                                                        __html: highlightText(course.title, searchText),
                                                    }}
                                                    className="font-semibold"
                                                ></div>
                                                
                                            </div>
                                        </div>
                                    </a>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MobileSearch;