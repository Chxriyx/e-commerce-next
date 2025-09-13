import { EnquireForm } from './EnquireForm';
import Image from 'next/image';
import contactBg from "@/public/images/contactBg.png";
import React from 'react'
import Oracle from '@/public/images/Oracle-colored.png';
import HSBC from '@/public/images/HSBC-colored.png';
import TheIdenpendant from '@/public/images/Idenpendant-colored.png';
import SIEMENS from '@/public/images/SIEMENS-colored.png';
import RingCentral from '@/public/images/RingCentral-colored.png';
import Deloitte from '@/public/images/Deloitte-colored.png';
import skillupPartners from "@/public/images/skillupPartners.png";

const logos = [
    { src: Oracle, alt: 'NHS' },
    { src: HSBC, alt: 'HSBC' },
    { src: TheIdenpendant, alt: 'The Independent' },
    { src: SIEMENS, alt: 'Jaguar' },
    { src: RingCentral, alt: 'RingCentral' },
    { src: Deloitte, alt: 'Deloitte' }
    // Add more logos as needed
];

function Prince2Business() {
    return (
        <div className="-mb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="col-span-1 lg:col-span-6 flex justify-center mt-8 md:mt-16 px-6 xl:px-0">
                    <div className="max-w-4xl lg:max-w-xl">
                        <div className="pb-10">
                            <div className="">
                                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black-600">Why Prince2.org</h1>
                                <p className="text-base sm:text-lg font-normal text-gray-600 mt-3">
                                    When you pick Prince2.org as your training partner, you get top-notch project management training that’s flexible and fits your needs. Here’s why companies trust us:
                                </p>

                                <h3 className="text-lg sm:text-xl font-semibold text-black-800 mt-8 sm:mt-12">
                                    Our approach to corporate and team training follows a seven-step process.
                                </h3>

                                <ul className="pt-5 space-y-4">
                                    {[
                                        {
                                            step: "Step 1. Assessment:",
                                            description: "We begin by engaging with you to understand and assess your training needs."
                                        },
                                        {
                                            step: "Step 2. Situational Analysis:",
                                            description: "Next, we analyse the current situation of your staff or team to identify gaps between their existing skills and your desired outcomes."
                                        },
                                        {
                                            step: "Step 3. Proposal:",
                                            description: "We present a tailored training proposal to bridge those gaps, or we listen to your suggestions for training initiatives."
                                        },
                                        {
                                            step: "Step 4. Quotation:",
                                            description: "Once we agree on the proposal, we provide a customized quotation that fits your budget."
                                        },
                                        {
                                            step: "Step 5. Training Delivery:",
                                            description: "After confirming financial arrangements, we deliver the training as outlined in our proposal."
                                        },
                                        {
                                            step: "Step 6. Monitoring and Support:",
                                            description: "Post-training, we analyse the outcomes to ensure effectiveness and gather feedback."
                                        },
                                        {
                                            step: "Step 7. Continuous Improvement:",
                                            description: "We collect your feedback and offer ongoing support based on our monitoring report to help you meet your evolving needs."
                                        }
                                    ].map((item, index) => (
                                        <li key={index} className="flex items-start">
                                            <span className="text-green-500 mr-2">✓</span>
                                            <span>
                                                <strong>{item.step}</strong> {item.description}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <h3 className="text-lg sm:text-xl font-semibold text-black-800 mt-8 sm:mt-12">
                                    Why Choose Us?
                                </h3>
                                <ul className="pt-5 space-y-4">
                                    {[
                                        {
                                            label: "Expert Instructors:",
                                            description: "All training is delivered by accredited trainers with industry expertise."
                                        },
                                        {
                                            label: "Flexible Training Methods:",
                                            description: "We offer various training formats, including Online Self-Study, Virtual Classroom, and Onsite Training, to suit your preferences."
                                        },
                                        {
                                            label: "Accreditation:",
                                            description: "We are a PeopleCert (AXELOS) Accredited Training Organization (ATO), ensuring high-quality training standards."
                                        },
                                        {
                                            label: "Quality Materials:",
                                            description: "Our training materials are accredited by PeopleCert (AXELOS)."
                                        },
                                        {
                                            label: "Proven Success:",
                                            description: "We boast industry-leading exam pass rates and high learner satisfaction."
                                        },
                                        {
                                            label: "Free Resources:",
                                            description: "Enjoy complimentary exam preparation webinars and career support consultations."
                                        },
                                        {
                                            label: "Interactive Learning:",
                                            description: "Access engaging video tutorials from accredited trainers and participate in live simulated mock exams for online self-study."
                                        },
                                        {
                                            label: "Real-World Applications:",
                                            description: "We incorporate case studies and scenario discussions to enhance learning relevance."
                                        }
                                    ].map((item, index) => (
                                        <li key={index} className="flex items-start">
                                            <span className="text-green-500 mr-2">✓</span>
                                            <span>
                                                <strong>{item.label}</strong> {item.description}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <p className="text-base sm:text-lg font-normal text-gray-600 mt-10">
                                    With Prince2.org, you get a training solution that’s flexible, budget-friendly, and focused on providing the best project management skills.
                                </p>
                                <p className="text-base sm:text-lg font-normal text-gray-600 mt-5">
                                    Ready to improve your workforce? We’re here to help you succeed!
                                </p>
                            </div>

                            <div className="mt-8 sm:mt-12 hidden">
                                <h4 className="text-lg sm:text-xl font-semibold text-black-800 mb-6 sm:mb-10">Trusted by:</h4>
                                <div className="xl:max-w-2xl mb-10">
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-8">
                                        {logos.map((logo, index) => (
                                            <Image
                                                key={index}
                                                src={logo.src}
                                                alt={logo.alt}
                                                className="h-auto w-full object-contain"
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-span-1 lg:col-span-6 py-16 contactBg px-6 xl:px-0" style={{ backgroundImage: `url(${contactBg.src})` }}>
                    <div className="text-center xl:w-4/5 mx-auto">
                        <div className="bg-alabaster-50 my-0 mx-auto p-4 sm:p-7 rounded-xl">
                            <EnquireForm />
                        </div>
                        <Image src={skillupPartners} alt='skillupPartners' className='mt-20' />
                    </div>
                </div>
            </div>
           
        </div>
    )
}

export default Prince2Business