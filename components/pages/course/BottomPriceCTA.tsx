'use client'
import React, { useState, useEffect, useRef } from 'react'
import { loadStripe, Stripe } from '@stripe/stripe-js'
import { useCurrency } from '@/components/common/CurrencyContex'
import EnquireModal from './CourseComponents/EnquireModal';
import { toast } from 'react-toastify';

interface Props {
    course: {
        title: string;
        sub_title: string;
        regular_price: number;
        sale_price: number;
        product_id: string;
        coupon_code: string;
        slug: string;
        promo_end_date_and_time: string;
        offer_percentage: number;
        image_url: string;
    }
}

const stripePromise: Promise<Stripe | null> = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY as string);
export default function BottomPriceCTA({ course }: Props) {

    const [loading, setLoading] = useState(false);
    const { currencySymbol, convertPrice, currencyCode } = useCurrency();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(true);  // State to control visibility of the bottomPricecard
    const bottomPriceRef = useRef<HTMLDivElement>(null);  // Reference for the bottom price section

    const handleClick = async () => {
        const stripe = await stripePromise;

        if (!stripe) {
            console.error('Stripe failed to load.');
            return;
        }

        const response = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/stripe`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                productId: course.product_id,
                slug: course.slug,
                currencyCode: currencyCode,
                price: convertPrice(course.sale_price),
            }),
        });

        if (response.status === 200) {
            const session = await response.json();
            const result = await stripe.redirectToCheckout({
                sessionId: session.id,
            });
            if (result.error) {
                console.error('Error: handle click', result.error.message);
            }
        } else {
            toast.error('Something went wrong. Please try again.');
        }
    };

    const handleModalToggle = () => {
        setIsModalOpen(!isModalOpen);
    };

    // IntersectionObserver logic to hide bottomPricecard when footer touches the top
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(false); // Hide bottomPricecard when footer is visible
                    } else {
                        setIsVisible(true);  // Show it when footer is not intersecting
                    }
                });
            },
            { threshold: 0, rootMargin: '0px' }  // Adjust the margin if needed
        );

        const footerElement = document.getElementById('footer'); // Ensure the footer has an ID 'footer'
        if (footerElement) {
            observer.observe(footerElement);
        }

        // Clean up observer on component unmount
        return () => {
            if (footerElement) {
                observer.unobserve(footerElement);
            }
        };
    }, []);

    return (
        <div className={`bottomPricecard ${isVisible ? 'block' : 'hidden'}`} ref={bottomPriceRef}>
            <section className="w-full fixed bottom-0 block lg:hidden z-10">
                <div className="bg-white">
                    <div className="container">
                        <div className="p-5">
                            <button onClick={handleClick} className="bg-purple-800 rounded-lg text-white p-2.5 text-center w-full">
                                <p className='text-white font-semibold text-lg'>
                                    Buy now {currencySymbol}{convertPrice(course.sale_price)}
                                    <del className='text-gray-300 text-[16px] ms-2'>{currencySymbol}{convertPrice(course.regular_price)}</del>
                                </p>
                                {loading && <div className="ml-3 animate-spin rounded-full h-5 w-5 border-b-2 border-white" />}
                            </button>
                            <button
                                onClick={handleModalToggle}
                                className="w-full bg-transparent text-black-600 border border-white pt-2.5 cursor-pointer rounded-lg"
                            >
                                Enquire Now
                            </button>
                        </div>
                    </div>
                </div>
                {isModalOpen && (
                    <EnquireModal isOpen={isModalOpen} onClose={handleModalToggle} course={course} />
                )}
            </section>
        </div>
    )
}
