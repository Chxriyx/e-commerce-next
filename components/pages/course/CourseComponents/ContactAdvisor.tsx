'use client'
import React, { useState } from 'react';
import { Button, NavbarMenuToggle } from '@nextui-org/react'
import guidanceBg from "@/public/images/guidanceBg.png";
import guidanceImg from "@/public/images/guidanceImg.png";
import EnquireModal from './EnquireModal';


interface ContactAdvisorProps {
    course: {
        title: string;
    }
}

const ContactAdvisor: React.FC<ContactAdvisorProps> = ({ course }) => {

    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleModalToggle = () => {
        setIsModalOpen(!isModalOpen);
    };

    return (
        <div className="lg:mt-10">
                <div
                    className='Guidance flex items-center rounded-lg relative'
                    style={{ backgroundImage: `url(${guidanceBg.src})` }}
                >
                    <img src={guidanceImg.src} className='mt-10 hidden md:block ml-5' alt="guidanceImg" />
                    <div className="w-full xl:w-[60%] p-6 md:p-0 md:pl-6">
                        <p className='text-base font-medium text-black-600'>Need more information</p>
                        <h2 className='text-lg sm:text-2xl font-semibold text-black-600 mt-3'>Uncertain? Seeking guidance?</h2>
                        <div className="mt-7">
                                <div className="flex gap-2 items-baseline mb-2">
                                <p className="text-sm sm:text-base font-normal text-gray-450">Our education advisors offer answers and impartial advice on transitioning to a successful career in Project Management</p>
                                </div>
                        </div>
                        <div className="mt-10">
                            <Button onClick={handleModalToggle} variant="solid" aria-label="call" radius='full' className='bg-black-700 text-white rounded-lg font-medium'>
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M16.5001 12.6901V14.9401C16.5009 15.1489 16.4581 15.3557 16.3745 15.5471C16.2908 15.7385 16.168 15.9103 16.0141 16.0515C15.8602 16.1927 15.6785 16.3002 15.4806 16.3671C15.2828 16.434 15.0731 16.4589 14.8651 16.4401C12.5572 16.1893 10.3403 15.4007 8.39257 14.1376C6.58044 12.9861 5.04407 11.4497 3.89257 9.63757C2.62506 7.68098 1.83625 5.45332 1.59007 3.13507C1.57133 2.92767 1.59598 2.71864 1.66245 2.52129C1.72892 2.32394 1.83575 2.14259 1.97615 1.98879C2.11654 1.83499 2.28743 1.7121 2.47792 1.62796C2.6684 1.54382 2.87433 1.50027 3.08257 1.50007H5.33257C5.69655 1.49649 6.04942 1.62538 6.32539 1.86272C6.60137 2.10006 6.78163 2.42966 6.83257 2.79007C6.92754 3.51012 7.10366 4.21712 7.35757 4.89757C7.45848 5.16602 7.48032 5.45776 7.4205 5.73823C7.36069 6.01871 7.22172 6.27616 7.02007 6.48007L6.06757 7.43257C7.13524 9.31023 8.68991 10.8649 10.5676 11.9326L11.5201 10.9801C11.724 10.7784 11.9814 10.6395 12.2619 10.5796C12.5424 10.5198 12.8341 10.5417 13.1026 10.6426C13.783 10.8965 14.49 11.0726 15.2101 11.1676C15.5744 11.219 15.9071 11.4025 16.145 11.6832C16.3828 11.9639 16.5092 12.3223 16.5001 12.6901Z" stroke="#EEEEEE" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                                Contact your learning advisor
                            </Button>
                        </div>
                    </div>
                    {/* Modal and Overlay */}
                    {isModalOpen && (
                    <EnquireModal isOpen={isModalOpen} onClose={handleModalToggle}  course={course}/>
                    )}
                </div>
            </div>
    )
}

export default ContactAdvisor;
