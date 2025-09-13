"use client";
import Image from 'next/image'
import React, { useState, useEffect, useRef } from 'react';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/splide/dist/css/splide.min.css';
import PriceCard from './PriceCard';
import PriceCardPayments from '@/public/images/PriceCardPayments.png';
import PriceCardPayments2 from '@/public/images/PriceCardPayments2.png';

// Import sections components
import Overview from './CourseComponents/Overview';
import Include from './CourseComponents/Include';
import Modules from './CourseComponents/Modules';
import CareerProgression from './CourseComponents/CareerProgression';
import Requisites from './CourseComponents/Prerequisites';
import Certification from './CourseComponents/Certification';
import Awarding from './CourseComponents/Awarding';
import Tutor from './CourseComponents/Tutor';
import Faqs from './CourseComponents/Faqs';
import Curriculum from './CourseComponents/Curriculum';
import AcademicProgression from './CourseComponents/AcademicProgression';
import Experience from './CourseComponents/Experience';
import CoursepageSlider from './CourseComponents/CoursepageSlider';
import Prerequisites from './CourseComponents/Prerequisites';
import Freetrial from './CourseComponents/Freetrial';
import ContactAdvisor from './CourseComponents/ContactAdvisor';
import CoursePagePaymentMethods from './CourseComponents/CoursePagePaymentMethods';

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
        icon: string;
        description: string;
    }>;
    experience_section: Array<{
        title: string;
        paragraphs: string[];
        items: any[];
    }>;
    course_slider: {
        slider: SliderData;
    };
    entry_requirements: Array<{
        key_point: string;
    }>;
    awarding_body: Array<{
        logo: string;
        items: any[];
        paragraphs: any[];
    }>;
    certification: Array<{
        logo: string;
        description: string;
    }>;
    tutor: Array<{
        paragraph: string;
        tutor_name: string;
        tutor_image: string;
        tutor_specializations: string;
    }>;
    academic_progress: {
        key_points: any[];
        description: string;
    };
    career_progression: {
        [key: string]: {
            id: number;
            salary_avg: number;
            salary_max: number;
            salary_min: number;
            job_demand_increase: number;
            job_demand_description: string;
        };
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

    title: string;
    sub_title: string;
    regular_price: number;
    sale_price: number;
    product_id: string;
    coupon_code: string;
    slug: string;
    offer_percentage: number;
    promo_end_date_and_time: string;
    image_url: string;
    brochure_url: string;
}

interface StickySliderProps {
    course: Course;
}

const CoursePage: React.FC<StickySliderProps> = ({ course }) => {
    ; const [isSticky, setIsSticky] = useState(false);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [isAtRelatedCourses, setIsAtRelatedCourses] = useState(false);
    const [drawerHeight, setDrawerHeight] = useState(0);
    const [activeItem, setActiveItem] = useState('');

    const stickyWrapperRef = useRef<HTMLDivElement>(null);
    const drawerRef = useRef<HTMLDivElement>(null);

    const getConditionalItems = () => {
        const conditionalItems = [];

        if (course.course_overview && course.course_overview.paragraphs.length > 0) {
            conditionalItems.push({ name: 'Overview', sectionId: 'overview-section', component: Overview });
        }

        if (course.course_includes && course.course_includes.length > 0) {
            conditionalItems.push({ name: 'Whats Included', sectionId: 'include-section', component: Include });
        }

        if (course.experience_section && course.experience_section.length > 0) {
            conditionalItems.push({ name: 'Benefits', sectionId: 'experience-section', component: Experience });
        }

        if (course.method_of_assesment) {
            conditionalItems.push({ name: 'Method of assessment', sectionId: 'assessment-section', component: Modules });
        }


        if (course.course_slider && course.course_slider.slider.cards.length > 0) {
            conditionalItems.push({ name: 'Projects', sectionId: 'projects-section', component: CoursepageSlider });
        }

        if (course.entry_requirements && course.entry_requirements.length > 0) {
            conditionalItems.push({ name: 'Prerequisites', sectionId: 'prerequisites-section', component: Prerequisites });
        }


        conditionalItems.push({ name: 'Curriculum', sectionId: 'curriculum-section', component: Curriculum });

        conditionalItems.push({ name: 'Contact Advisor', sectionId: 'advisor-section', component: ContactAdvisor });

        if (course.awarding_body && course.awarding_body.length > 0) {
            conditionalItems.push({ name: 'Awarding', sectionId: 'awarding-section', component: Awarding });
        }

        if (course.certification && course.certification.length > 0) {
            conditionalItems.push({ name: 'Certification', sectionId: 'certification-section', component: Certification });
        }

        if (course.tutor && course.tutor.length > 0) {
            conditionalItems.push({ name: 'Tutor', sectionId: 'tutor-section', component: Tutor });
        }

        if (course.academic_progress && course.academic_progress.key_points.length > 0) {
            conditionalItems.push({ name: 'Academic Progression', sectionId: 'academic-section', component: AcademicProgression });
        }

        if (course.career_progression && Object.keys(course.career_progression).length > 0) {
            conditionalItems.push({ name: 'Career Progression', sectionId: 'career-section', component: CareerProgression });
        }

        conditionalItems.push({ name: 'Free Trial', sectionId: 'freetrial-section', component: Freetrial });

        if (course.faqs && course.faqs.length > 0) {
            conditionalItems.push({ name: 'Faqs', sectionId: 'faqs-section', component: Faqs });
        }

        return conditionalItems;
    };

    const items = getConditionalItems();

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 991);
        };

        const handleScroll = () => {
            const scrollPosition = window.scrollY;
            const stickyWrapper = stickyWrapperRef.current;
            const navbar = document.getElementById('main-navbar');

            if (stickyWrapper && navbar) {
                const stickyWrapperRect = stickyWrapper.getBoundingClientRect();
                const navbarRect = navbar.getBoundingClientRect();

                setIsSticky(scrollPosition > 100);
                setIsDrawerOpen(stickyWrapperRect.top <= navbarRect.bottom);
            }

            if (drawerRef.current && isDrawerOpen) {
                setDrawerHeight(drawerRef.current.offsetHeight);
            }

            setActiveItem(determineActiveSection());

            const relatedSection = document.getElementById('footer');
            if (relatedSection) {
                const relatedSectionTop = relatedSection.getBoundingClientRect().top;
                setIsAtRelatedCourses(relatedSectionTop <= window.innerHeight);
            }
        };

        checkMobile();
        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', checkMobile);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', checkMobile);
        };
    }, []);

    const handleItemClick = (item: typeof items[0]) => {
        setActiveItem(item.name);
        scrollToSection(item.sectionId);
    };

    const scrollToSection = (sectionId: string) => {
        const section = document.getElementById(sectionId);
        if (section) {
            const navbar = document.getElementById('main-navbar');
            const yOffset = -(navbar?.offsetHeight || 0) - 70;
            const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    };

    const determineActiveSection = () => {
        const navbar = document.getElementById('main-navbar');
        const scrollPosition = window.scrollY + (navbar?.offsetHeight || 0) + 100;

        for (let i = items.length - 1; i >= 0; i--) {
            const section = document.getElementById(items[i].sectionId);
            if (section && section.offsetTop <= scrollPosition) {
                return items[i].name;
            }
        }

        return items[0].name;
    };

    const itemSplideOptions = {
        type: "slide",
        autoWidth: true,
        trimSpace: true,
        arrows: false,
        pagination: false,
        gap: "1rem",
        perMove: 1,
    };

    return (
        <div>
            <section
                ref={stickyWrapperRef}
                className={`transition-all duration-300 ease-in-out mt-16 lg:mt-36 ${isSticky ? 'sticky' : ''}`}
                style={{
                    top: isSticky ? '0' : '0',
                    opacity: 1,
                    position: isSticky ? 'sticky' : 'relative'
                }}
            >
                <div className="container">
                    <div className="">
                        <div className="lg:grid grid-cols-1 lg:grid-cols-12 gap-10">
                            <div className="lg:col-span-8 xl:col-span-8 4xl:col-span-9 bg-white">
                                <div className="relative">
                                    <div className="relative border-b border-b-black-600 pb-4 stickyWrapper z-10">
                                        <Splide options={itemSplideOptions}>
                                            {items.map((item) => (
                                                <SplideSlide key={item.sectionId}>
                                                    <div className="flex justify-center w-full">
                                                        <div
                                                            className={`text-base font-medium w-full text-center py-3 px-4 rounded-md cursor-pointer text-nowrap overflow-hidden ${activeItem === item.name
                                                                ? 'text-black-600 bg-purple-600'
                                                                : 'text-black-600'
                                                                }`}
                                                            onClick={() => handleItemClick(item)}
                                                        >
                                                            {item.name}
                                                        </div>
                                                    </div>
                                                </SplideSlide>
                                            ))}
                                        </Splide>
                                    </div>
                                </div>
                            </div>
                            <div className="lg:col-span-4 xl:col-span-4 4xl:col-span-3">
                                {/* Add any content for the right column if needed */}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div
                ref={drawerRef}
                className={`drawer fixed top-0 left-0 w-full h-auto bg-white shadow-md p-4 xl:p-4 z-10 ${isDrawerOpen ? 'drawer-open' : ''
                    }`}
                style={{
                    transform: isDrawerOpen ? 'translateY(0)' : 'translateY(-100%)',
                    transition: 'transform 0.3s ease-in-out'
                }}
            >
                <div className="relative container">
                    <div className="relative">
                        <div className="relative drawerStickywrapper">
                            <Splide options={itemSplideOptions}>
                                {items.map((item) => (
                                    <SplideSlide key={item.sectionId}>
                                        <div className="flex justify-center w-full">
                                            <div
                                                className={`text-base font-medium w-full rounded-md text-center py-4 px-4 cursor-pointer text-nowrap overflow-hidden ${activeItem === item.name
                                                    ? 'text-black-600 bg-purple-600'
                                                    : 'text-black-600'
                                                    }`}
                                                onClick={() => handleItemClick(item)}
                                            >
                                                {item.name}
                                            </div>
                                        </div>
                                    </SplideSlide>
                                ))}
                            </Splide>
                        </div>
                    </div>
                </div>
            </div>

            <main className="container mx-auto">
                <div className="lg:grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-8 xl:col-span-8 4xl:col-span-9">
                        {items.map((item, index) => (
                            <section
                                key={item.sectionId}
                                id={item.sectionId}
                                className={`${index === 0 ? 'pt-10' : ''} ${index !== items.length - 1 ? 'pb-16 sm:pb-[85px]' : ''
                                    }`}
                            >
                                <item.component course={course} />
                            </section>
                        ))}
                    </div>
                    <div className={`lg:col-span-4 xl:col-span-4 4xl:col-span-3 justify-center hidden lg:flex ${isAtRelatedCourses ? 'relative' : '' }`} >
                        <div className={`PriceCard max-w-[300px] xl:max-w-[370px] bg-white ${isDrawerOpen ? 'fixed top-[120px] right-0 left-0 z-10' : '' } ${isAtRelatedCourses ? 'related-courses-style z-[1]' : ''}`}
                            style={{
                                ...(isAtRelatedCourses
                                    ? {
                                        transition: 'all .3s ease-in-out',
                                        width: '100%',
                                        position: 'absolute',
                                        top: 'auto',
                                        bottom: '0',
                                    }
                                    : {}),
                            }}
                        >
                            <div className=" shadow-light-shadow rounded-3 mx-auto border border-ash-100 rounded-2xl">
                                <PriceCard isPriceCardFixed={isDrawerOpen} course={course} />
                            </div>
                            <div className="border border-ash-100 rounded-2xl mt-6 py-5 paymentSection">
                                <CoursePagePaymentMethods/>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default CoursePage;