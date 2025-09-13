"use client";
import React from 'react';
import ContactCard from '@/components/common/ContactCard';
import contactImage1 from '@/public/images/contactImage1.png';
import contactImage2 from '@/public/images/contactImage2.png';
import contactImage3 from '@/public/images/contactImage3.png';
import contactImage4 from '@/public/images/contactImage4.png';

const Connect = () => {
    const contactCards = [
        {
            title: "Learner Support",
            image: { src: contactImage1.src },
            description: "We’re committed to providing you with the best learning experience possible. From technical assistance to course-related queries, our dedicated support team is here to help you every step of the way.",
            tag: { icon: { src: "/images/info-icon.png" }, text: "Get in touch" },
        },
        {
            title: "Partnership Inquiries",
            image: { src: contactImage2.src },
            description: "Looking to collaborate with us? We welcome partnership opportunities that align with our mission to deliver high-quality project management training. Let’s work together to create something great.",
            tag: { icon: { src: "/images/join-icon.png" }, text: "Join now" },
        },
        {
            title: "Privacy Policies",
            image: { src: contactImage3.src },
            description: "Your privacy matters to us. We are committed to safeguarding your personal information and maintaining transparency about how we handle your data.",
            tag: {
                icon: { src: "/images/email-icon.png" },
                text: (
                    <a href="mailto:privacy@prince2.org" className="text-white underline">
                        privacy@prince2.org
                    </a>
                )
            },
        },
        {
            title: "Connect With Us",
            image: { src: contactImage4.src },
            description: (
                <div>
                    <p>We’re here to help you take the next step in your project management journey. Whether you’re looking for advice on certifications, course details, or anything else, feel free to reach out and explore how we can assist you!</p>
                </div>
            ),
            tag: { icon: { src: "/images/contact-icon.png" }, text: "Get in touch" },
        }
    ];

    return (
        <div className='bg-white pt-20'>
            <div className="container mx-auto px-4">
                <div className="text-center mb-20">
                    <h2 className="text-3xl font-semibold text-black-900">More Ways We Can Connect</h2>
                    <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">
                        At Prince2.org, we believe in making communication easy and accessible. Whether you prefer email, phone, or in-person meetings, we’re always ready to support you and guide you through your learning journey.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {contactCards.map((card, index) => (
                        <ContactCard key={index} {...card} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Connect;
