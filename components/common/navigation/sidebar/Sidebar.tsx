import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaChevronDown, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { CloseButton } from '../../Icons';
import supabase from '@/utils/supabase';
import Agile from '@/public/images/Agile.svg';
import prince2 from '@/public/images/prince2.svg';
import CurrencyConverter from '../../CurrencyConverter';

interface SidebarProps {
    visible: boolean;
    closeHandler: () => void;
}

interface Course {
    title: string;
    slug: string;
    category_id: number;
    status: boolean;
    order_id: number;
}

interface MenuItem {
    title: string;
    link?: string;
    action?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ visible, closeHandler }) => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [activeView, setActiveView] = useState<'main' | 'explore'>('main');
    const [expandedCategory, setExpandedCategory] = useState<number | null>(null);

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
        { title: 'Explore courses', action: () => setActiveView('explore') },
        { title: 'Skill up your team', link: '/prince2-for-business' },
        { title: 'About us', link: '/about-us' },
        { title: 'Contact us', link: '/contact-us' },
    ];

    const courseCategories = [
        { id: 1, title: 'PRINCE2 ®', icon: prince2.src },
        { id: 2, title: 'PRINCE2 ® Agile', icon: Agile.src },
    ];

    const renderMainView = () => (
        <div className="flex flex-col h-full">
            <div className="px-6">
                {menuItems.map((item, index) => (
                    item.link ? (
                        <Link
                            key={index}
                            href={item.link}
                            className="block w-full font-semibold text-left py-4 border-b border-gray-200 border-opacity-30"
                            onClick={closeHandler}
                        >
                            {item.title}
                        </Link>
                    ) : (
                        <button
                            key={index}
                            className="w-full font-semibold text-left py-4 border-b border-gray-200 border-opacity-30"
                            onClick={item.action}
                        >
                            {item.title}
                        </button>
                    )
                ))}
            </div>
            <div className="p-6">
                <Link
                    href="tel:+442086098200"
                    className="block w-full bg-black-500 text-white py-3 px-4 rounded-full text-center"
                >
                    <svg className="w-5 h-5 mr-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    Book a call +4420-8609-8200
                </Link>
            </div>
            <div className="p-6">
                <CurrencyConverter />
            </div>

        </div>
    );

    const renderExploreView = () => (
        <div className="flex flex-col h-full px-6">
            <button
                className="flex items-center py-4 hover:bg-gray-100 border-b border-opacity-30 border-gray-200 mb-5"
                onClick={() => setActiveView('main')}
            >
                <FaChevronLeft className="mr-2" /> Explore courses
            </button>
            <div className="flex-grow">
                {courseCategories.map((category) => (
                    <div key={category.id} className="mb-3">
                        <button
                            className="w-full text-left py-3 px-4 flex items-center justify-between bg-purple-500 bg-opacity-10 rounded-lg hover:bg-gray-200 transition-colors duration-200"
                            onClick={() => setExpandedCategory(expandedCategory === category.id ? null : category.id)}
                        >
                            <div className="flex items-center">
                                <img src={category.icon} alt={category.title} className="w-8 h-8 mr-3" />
                                <span className="font-semibold text-sm">{category.title}</span>
                            </div>
                            {expandedCategory === category.id ? (
                                <FaChevronDown className="text-gray-600" />
                            ) : (
                                <FaChevronRight className="text-gray-600" />
                            )}
                        </button>
                        {expandedCategory === category.id && (
                            <div className="mt-2 bg-white rounded-lg ">
                                {courses
                                    .filter(course => course.category_id === category.id)
                                    .map((course, index) => (
                                        <Link
                                            key={index}
                                            href={`/courses/${course.slug}`}
                                            className="block py-3 px-4 text-sm text-black-500 hover:bg-gray-50 transition-colors duration-200"
                                            onClick={closeHandler}
                                        >
                                            {course.title}
                                        </Link>
                                    ))
                                }
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div
            className={`fixed inset-0 z-40 flex transition-transform duration-500 ease-in-out ${
                visible ? 'translate-x-0' : '-translate-x-full'
            }`}
        >
            <div
                className="fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-500 ease-in-out"
                onClick={closeHandler}
            ></div>
            <div
                className={`relative flex flex-col w-full max-w-sm bg-white transition-transform duration-500 ease-in-out ${
                    visible ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="flex justify-between items-center p-6 shadow">
                    <h2 className="text-xl font-semibold">PRINCE2</h2>
                    <button onClick={closeHandler}>
                        <CloseButton size={24} />
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {activeView === 'main' && renderMainView()}
                    {activeView === 'explore' && renderExploreView()}
                </div>
            </div>
        </div>
    );
};

export default Sidebar;