'use client'

import React, { useState, useEffect } from 'react';
import Splide from '@splidejs/splide';
import '@splidejs/splide/dist/css/splide.min.css';

function Content() {
    const [activeTab, setActiveTab] = useState(1); // State to track active tab

    // Array of tab data
    const tabs = [
        {
            id: 1,
            title: 'Definitions ',
            content: (
                <>
                    <ul className="list-disc pl-10">
                        <li className="pb-2"><span className="font-bold pr-2">"We," "Us," "Our":</span> Refers to the operators of PRINCE2.org. </li>
                        <li className="pb-2"><span className="font-bold pr-2">"Client," "You," "Your":</span> Refers to individuals or organizations engaging with our services or using the website. </li>
                        <li className="pb-2"><span className="font-bold pr-2">"The Website":</span> Refers to <a href="http://www.prince.org">www.prince.org</a> </li>
                        <li className="pb-2"><span className="font-bold pr-2">"Terms and Conditions":</span>Refers to the terms governing the use of our services and the website.</li>
                        <li className="pb-2"><span className="font-bold pr-2">"Services": </span>Refers to the provision of training, exams, or related services offered via the website. </li>
                        <li className="pb-2"><span className="font-bold pr-2">"GDPR":</span>Refers to the General Data Protection Regulation (EU) 2016/679 on the protection of personal data.</li>
                    </ul>
                </>
            ),
        },
        {
            id: 2,
            title: 'Data We Collect',
            content: (
                <>
                    <p className="mt-7 text-base font-normal text-gray-350 pb-2">
                    We may collect the following personal data when you engage with us through the website, email, or telephone: 
                    </p>
                    <ul className="list-disc pl-10">
                        <li className="pb-2"><span className="font-bold pr-2">Name and Contact Details:</span>This includes your full name, email address, postal address, and phone number. We collect this information to respond to inquiries and deliver appropriate services.</li>
                        <li className="pb-2"><span className="font-bold pr-2">Billing Information:</span>This includes necessary data to process payments for services you purchase. We do not store payment details after the transaction is completed.</li>
                        <li className="pb-2"><span className="font-bold pr-2">Additional Information:</span> In certain circumstances, such as enrolling in educational programs or exams, we may request further personal information to fulfil legal or funding requirements. </li>
                    </ul>
                    <p className="text-base font-normal text-gray-350 pb-2">
                    We may also collect data from your interactions with our website. Please refer to our Cookies Policy for more details on data collection related to website usage. 
                    </p>
                </>
            ),
        },
        {
            id: 3,
            title: 'How We Use Your Data',
            content: (
                <>
                    <p className="mt-7 text-base font-normal text-gray-350 pb-2">The information collected is primarily used to provide services to you. In particular, we may use your data for:</p>
                    <ul className="list-disc pl-10">
                        <li className="pb-2">Providing the services you requested. </li>
                        <li className="pb-2">Managing your account and processing bookings. </li>
                        <li className="pb-2">Communicating efficiently and responding to queries</li>
                        <li className="pb-2">Sending relevant information on services similar to those you’ve engaged with.</li>
                        <li className="pb-2">Notifying you about changes to the website or our services.</li>
                        <li className="pb-2">Processing exams or courses in collaboration with our training and certification partners. </li>
                    </ul>
                </>
            ),
        },
        {
            id: 4,
            title: 'Lawful Basis for Processing Data',
            content: (
                <>
                    <p className="mt-7 text-base font-normal text-gray-350 pb-2">
                        We process personal data based on the following legal grounds:
                    </p>
                    <ul className="list-disc pl-10">
                        <li className="pb-2"><span className="font-bold pr-2">Contractual Necessity:</span>If you engage with our services, we will process your data to fulfil our contractual obligations, such as booking courses or exams.</li>
                        <li className="pb-2"><span className="font-bold pr-2">Legitimate Interests: </span>We may process your data to inform you of relevant services that may enhance your career. </li>
                        <li className="pb-2"><span className="font-bold pr-2">Consent:</span>We will obtain your consent before contacting you for marketing purposes or in response to specific inquiries.</li>
                    </ul>
                </>
            ),
        },
        {
            id: 5,
            title: 'Direct Marketing ',
            content: (
                <>
                    <p className="mt-7 text-base font-normal text-gray-350 pb-2">
                    We may send you marketing communications if you’ve purchased our services and we believe there are similar products or services that may interest you. You can unsubscribe at any time by clicking "unsubscribe" in our emails or by visiting our Unsubscribe Page.                     </p>
                </>
            ),
        },
        {
            id: 6,
            title: 'Sharing Your Data',
            content: (
                <>
                    <p className="mt-7 text-base font-normal text-gray-350 pb-2">
                    We do not sell your personal data. However, we may share data with third-party service providers or certification bodies involved in delivering the service. For example, your data may be shared with examination institutes like PeopleCert when necessary to process exams or certifications. 
                    </p>
                </>
            ),
        },
        {
            id: 7,
            title: 'Data Security',
            content: (
                <>
                    <p className="mt-7 text-base font-normal text-gray-350 pb-2">
                    We take data security seriously and store personal data on secure servers within the EU. While we implement strict security measures, please be aware that data transmission over the internet, such as through emails, is not completely secure, and we cannot guarantee absolute security of your information during transmission. 
                    </p>
                </>
            ),
        },
        {
            id: 8,
            title: 'Your Rights',
            content: (
                <>
                    <p className="mt-7 text-base font-normal text-gray-350 pb-2">
                    You have the right to: 
                    </p>
                    <ul className="list-disc pl-10">
                        <li className="pb-2"><span className="font-bold pr-2">Access:</span>Request access to the personal data we hold about you. </li>
                        <li className="pb-2"><span className="font-bold pr-2">Rectification:</span>Request that any inaccurate or incomplete data be corrected.</li>
                        <li className="pb-2"><span className="font-bold pr-2">Erasure: </span>Request the deletion of your personal data where appropriate.</li>
                        <li><span>Portability: </span>Request that we provide your data in a format that allows you to transfer it to another provider.</li>
                    </ul>
                    <p className="mt-2 text-base font-normal text-gray-350 pb-2">To exercise any of these rights, please contact us through the methods detailed below. </p>
                </>
            ),
        },
        {
            id: 9,
            title: 'Information We Share',
            content: (
                <>
                    <p className="mt-7 text-base font-normal text-gray-350 pb-2">
                    We are committed to protecting your personal data and will not sell or otherwise disclose your personal information, except as described below: 
                    </p>
                    <ul className="list-disc pl-10">
                        <li className="pb-2"><span className="font-bold pr-2">Service Providers:</span>We may share your data with third-party service providers who help us deliver our services, such as exam registration and training delivery. These providers are bound by strict confidentiality agreements and are only allowed to use your data for the purposes of providing these services. </li>
                        <li className="pb-2"><span className="font-bold pr-2">Certification Bodies:</span>If you are taking an exam or certification course, we may need to share your details (e.g., name and email) with external examination bodies, such as PeopleCert or APMG, to facilitate registration and certification. </li>
                        <li className="pb-2"><span className="font-bold pr-2">Legal Obligations:</span>We may disclose personal information when required to do so by law or legal process, such as complying with a court order or responding to a request from law enforcement authorities.</li>
                        <li className="pb-2"><span className="font-bold pr-2">Business Transfers</span>In the event of a merger, acquisition, or sale of our business, personal data held by us may be transferred to the new entity as part of the transaction but will remain subject to the protections outlined in this Privacy Policy.</li>
                    </ul>
                    <p className="mt-2 text-base font-normal text-gray-350 pb-2">We ensure that all third parties processing data on our behalf comply with relevant data protection laws and take necessary steps to protect your information. </p>
                </>
            ),
        },
        {
            id: 10,
            title: 'Use of Cookies and Other Technologies',
            content: (
                <>
                    <p className="mt-7 text-base font-normal text-gray-350 pb-2">
                    We use cookies and similar technologies to enhance your experience on our website, provide personalized content, and improve our services. Cookies are small files stored on your device that help us remember your preferences and collect data about your interactions with our website. 
                    </p>
                    <ul className="list-disc pl-10">
                        <li className="pb-2"><span className="font-bold pr-2">Types of Cookies We Use:</span>
                            <ul>
                                <li className="pb-2"><span className="font-bold pr-2">Essential Cookies: </span>These are necessary for the website to function properly, allowing you to navigate our site and use features such as secure logins and shopping baskets. </li>
                                <li className="pb-2"><span className="font-bold pr-2">Performance and Analytical Cookies:</span>These cookies help us understand how users interact with our website by collecting information about pages visited, time spent on each page, and overall performance. This data is anonymized and used for statistical purposes only.</li>
                                <li className="pb-2"><span className="font-bold pr-2">Targeting Cookies: </span>These track your browsing activity on our website and allow us to display ads and content relevant to your interests.</li>
                            </ul>
                        </li>
                        <li className="pb-2"><span className="font-bold pr-2">Third-Party Cookies:</span>We may also use third-party services, such as Google Analytics, to monitor website traffic and behaviour. These third parties may place cookies on your device, but they are not controlled by us. For more information on how Google Analytics uses cookies, you can opt-out here.</li>
                        <li className="pb-2"><span className="font-bold pr-2">Managing Cookies:</span>You have control over your cookie preferences and can block or delete cookies through your browser settings. However, please note that disabling certain cookies may impact the functionality and user experience on our website.</li>
                    </ul>
                    <p className="mt-2 text-base font-normal text-gray-350 pb-2">In addition to cookies, we may use other technologies, such as web beacons or pixel tags, to track user activity on our website. These tools help us better understand the effectiveness of our content and marketing efforts. </p>
                </>
            ),
        },
        {
            id: 11,
            title: 'Updates to This Policy ',
            content: (
                <>
                    <p className="mt-7 text-base font-normal text-gray-350 pb-2">
                    We may update this Privacy Policy periodically. Please check this page regularly to stay informed of any changes.
                    </p>
                </>
            ),
        },
        {
            id: 12,
            title: 'Contact Us',
            content: (
                <>
                    <p className="mt-7 text-base font-normal text-gray-350 pb-2">
                        If you have any questions regarding this policy or wish to exercise your data rights, please contact us at: <a href="mail-to:info@Prince2.org">info@Prince2.org</a>  
                    </p>
                </>
            ),
        },
    ];

    // Initialize Splide for mobile slider
    useEffect(() => {
        new Splide('.splide', {
            type: 'slide',
            autoWidth: true,
            autoplay: false,
            trimSpace: true,
            arrows: true,
            pagination: false,
            gap: '1rem',
            perMove: 1,
        }).mount();
    }, []);

    return (
        <section>
            <div className="container max-w-7xl privacy">
                <div className="mt-14">
                    <p className="text-black-900 text-base sm:text-lg font-medium">
                        Effective date: 09th of September 2024
                    </p>
                    <div className="mt-10">
                        <h6 className="text-lg sm:text-2xl font-medium text-black-600">
                            Table of contents
                        </h6>
                    </div>

                   

                    {/* Mobile slider for small screens */}
                    <div className=" splide mt-8">
                        <div className="splide__track">
                            <ul className="splide__list">
                                {tabs.map((tab) => (
                                    <li className="splide__slide" key={tab.id}>
                                        <div
                                            className={`bg-black-600 text-white p-6 cursor-pointer w-[220px] h-[235px] ${activeTab === tab.id ? 'border-b-4 border-red-500' : ''
                                                }`}
                                            onClick={() => setActiveTab(tab.id)}
                                        >
                                            <h3 className="text-4xl font-bold mb-2">{`${tab.id}.`}</h3>
                                            <p>{tab.title}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Tab Content */}
                    <div className="mt-12">
                        <div>
                            {tabs.map((tab) =>
                                activeTab === tab.id ? (
                                    <div key={tab.id}>
                                        <h4 className="text-lg sm:text-2xl font-semibold text-black-900">
                                            {tab.title}
                                        </h4>
                                        {tab.content}
                                    </div>
                                ) : null
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Content;
