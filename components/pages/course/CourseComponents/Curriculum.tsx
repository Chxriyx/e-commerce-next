import React, { useState } from 'react';
import { FaRegFileAlt, FaRegFilePdf, FaChevronRight, FaPlay, FaClipboardCheck, FaCheckSquare } from 'react-icons/fa';
import { CheckmarkIcon } from '@/components/common/Icons';
import { Button, NavbarMenuToggle } from '@nextui-org/react'
import BrochureModal from '../BrochureModal';

interface SubItem {
    icon: 'file' | 'pdf' | 'video' | 'exam' | 'check';
    text: string;
    duration?: string;
}

interface CurriculumItem {
    module_no: string;
    module_title?: string;
    details?: SubItem[];
}

interface Course {
    curriculum: CurriculumItem[];
    brochure_url: string;
    title: string;
    // Add other course properties as needed
}

interface CurriculumProps {
    course: Course;
}

const Curriculum: React.FC<CurriculumProps> = ({ course }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const handleModalToggle = () => {
        setIsModalOpen(!isModalOpen);
    };    

    const toggleCurriculum = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    const getIcon = (iconType: 'file' | 'pdf' | 'video' | 'exam' | 'check') => {
        switch (iconType) {
            case 'file':
                return <FaRegFileAlt className="text-purple-800" />;
            case 'pdf':
                return <FaRegFilePdf className="text-purple-800" />;
            case 'video':
                return <FaPlay className="text-purple-800" />;
            case 'exam':
                return <FaClipboardCheck className="text-purple-800" />;
            case 'check':
                return <FaCheckSquare  className="text-purple-800" />;
            default:
                return null;
        }
    };

    // Check if course or curriculum is missing or empty
    if (!course || !course.curriculum || course.curriculum.length === 0) {
        return <p>No curriculum available for this course.</p>;
    }

    return (
        <div className="w-full">
            <p className='text-base font-medium text-purple-800 uppercase'>Course Curriculum</p>
            <div className="mt-3 sm:flex justify-between items-center pb-3">
                <h2 className='text-lg sm:text-2xl font-semibold text-black-600'>What You Will Learn</h2>
                <button onClick={handleModalToggle} className="mt-3 sm:mt-0 flex items-center px-4 py-2 bg-white text-black-600 text-lg font-medium rounded-lg border border-gray-300 hover:bg-gray-50 transition">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                    </svg>
                    Download Brochure
                </button>
                {isModalOpen && (
                    <BrochureModal isOpen={isModalOpen} onClose={handleModalToggle} brochureUrl={course.brochure_url} source={course.title}/>
                )}
            </div>     
            <div className="bg-white rounded-xl border border-gray-800 border-opacity-50 overflow-hidden mt-4">
                {course.curriculum.map((item, index) => (
                    <div key={index} className="border-b border-gray-800 border-opacity-50 last:border-b-0">
                        <div
                            className="p-4 py-6 flex items-center justify-between cursor-pointer"
                            onClick={() => toggleCurriculum(index)}
                        >
                            <span className="text-gray-800 font-medium">
                                {item.module_no} {item.module_title && <span className="text-gray-600 font-normal">{item.module_title}</span>}
                            </span>
                            {item.details && item.details.length > 0 && (
                                <FaChevronRight
                                    className={`text-gray-800 transition-transform duration-200 ${activeIndex === index ? 'rotate-90' : ''}`}
                                />
                            )}
                        </div>
                        {activeIndex === index && item.details && (
                            <div>
                                {item.details.map((subItem, subIndex) => (
                                    <div key={subIndex} className="flex items-center border-b border-gray-800 border-opacity-50 px-4 py-6 last:border-b-0">
                                        <div className="mr-3 w-6 h-6 rounded-full flex items-center justify-center">
                                            {getIcon(subItem.icon)}
                                        </div>
                                        <div className="flex-grow text-sm text-gray-600 whitespace-nowrap overflow-hidden text-ellipsis">
                                            {subItem.text}
                                        </div>
                                        {subItem.duration && (
                                            <div className="text-xs text-gray-400 px-3 py-2 bg-purple-100 rounded-xl whitespace-nowrap overflow-hidden text-ellipsis">
                                                Duration: {subItem.duration}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>            
        </div>
    );
};

export default Curriculum;