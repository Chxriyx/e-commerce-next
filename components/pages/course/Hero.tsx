'use client'
import { useCurrency } from '@/components/common/CurrencyContex'
import { Share } from '@/components/common/Icons'
import Languages from '@/public/images/lang.png'
import Prince2 from '@/public/images/prince2-logo.png'
import { Button } from '@nextui-org/react'
import { loadStripe, Stripe } from '@stripe/stripe-js'
import Image from 'next/image'
import React, { useState } from 'react'
import ShareModal from './CourseComponents/ShareModal'
import { EnquireForm } from './EnquireForm'
import PriceCardMobile from './PriceCardMobile'
import { toast} from 'react-toastify';

interface HeroProps {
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
        awarding_logo: string;
      }
}

const stripePromise: Promise<Stripe | null> = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY as string);

/**
 * Renders the hero section for a course page, including the course title, 
 * description, and a call-to-action button to buy the course. Also includes
 * a modal for sharing the course and a form for enquiring about the course.
 * 
 * @param {HeroProps} props - The course object containing its title, description, 
 * price, and other details.
 * @returns {JSX.Element} The hero section of the course page.
 */
export const Hero: React.FC<HeroProps> = ({ course }: HeroProps): JSX.Element => {

    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const { currencySymbol, convertPrice, currencyCode } = useCurrency();
    const handleClick = async () => {
        const stripe = await stripePromise;

        if (!stripe) {
            console.error('Stripe failed to load.');
            return;
        }
        ;

        //response
        const response = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/stripe`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json', // Ensure the server knows you're sending JSON
            },
            body: JSON.stringify({
                productId: course.product_id, // Send the productId in the body
                slug: course.slug,
                currencyCode: currencyCode,
                price: convertPrice(course.sale_price),
            }),
        });

        if (response.status === 200) {
            const session = await response.json();
            // Redirect to Stripe Checkout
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
        setIsModalOpen(!isModalOpen);  // Toggle modal state
    };

    return (
        <section className="w-full relative">
            <div className="course-hero-clip-path absolute w-full h-[95%] lg:h-full bg-teal-800"></div>
            <div className="container">
                <div className='block md:grid lg:grid-cols-12 sm:grid-cols-1 gap-4 justify-between pt-10 sm:pt-20'>
                    <div className="col-span-8">
                        <h1 className="text-3xl sm:text-5xl leading-10 font-bold text-left max-w-3xl mb-4 text-white">
                            {course.title}
                        </h1>
                        <p className="text-white text-lg sm:text-lg mb-10 max-w-2xl mt-5">
                            {course.sub_title}
                        </p>
                        <div className="grid md:flex justify-start items-center gap-6">
                            <Button radius="sm" className='bg-black-700 px-4 hidden lg:block' onClick={handleClick}>
                                <p className='text-white font-semibold text-lg'>Buy {currencySymbol}{convertPrice(course.sale_price)}<del className='text-gray-300 text-[16px] ms-2'>{currencySymbol}{convertPrice(course.regular_price)}</del></p>
                            </Button>
                            <a onClick={handleModalToggle} className='flex items-center gap-2 px-6 text-white text-lg cursor-pointer bg-whiteblur-100 p-2 rounded-lg lg:bg-transparent'>
                                <Share />
                                Share this course
                            </a>
                        </div>

                        <div className="text-center block lg:hidden mt-10">
                            <div className="bg-alabaster-50 my-0 mx-auto p-4 sm:p-7 rounded-xl -mb-20">
                                <EnquireForm courseTitle={course.title} />
                            </div>
                        </div>
                        <div className="sm:grid-cols-1 md:grid-cols-2 gap-8 lg:-mb-20 mt-10 py-5 lg:max-w-[90%] hidden lg:grid">
                            <div className="lang-box p-4 bg-white rounded-lg border-1 border-gray-100">
                                <div className="logos">
                                    <Image src={Languages} alt='languages' />
                                </div>
                                <h4 className="text-black-400 py-4 font-semibold text-lg">Course Languages</h4>
                                <p className='text-small text-gray-600 line-clamp-3'>Courses are available in multiple languages, catering to diverse learners and ensuring they grasp and apply PRINCE2&reg; principles effectively.</p>
                            </div>
                            <div className="awrding-box p-4 bg-white rounded-lg border-1 border-gray-100">
                                <div className="logos">
                                    <Image src={course.awarding_logo} width={130} height={130} alt='languages' />
                                </div>
                                <h4 className="text-black-400 py-4 font-semibold text-lg">Accredited Training Providers</h4>
                                <p className='text-small text-gray-600 line-clamp-3'>All courses are delivered by accredited providers, guaranteeing high-quality education and recognised certification.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-span-4">
                        <div className="text-center hidden lg:block">
                            <div className="bg-alabaster-50 my-0 mx-auto p-4 sm:p-7 rounded-xl -mb-20">
                                <EnquireForm courseTitle={course.title} />
                            </div>
                        </div>
                        <div className="block lg:hidden mt-20">
                            <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 -mb-20 mt-10 py-5 lg:max-w-[90%]">
                                <div className="lang-box p-4 bg-white rounded-lg border-1 border-gray-100">
                                    <div className="logos">
                                        <Image src={Languages} alt='languages' />
                                    </div>
                                    <h4 className="text-black-400 py-4 font-semibold text-lg">Course Languages</h4>
                                    <p className='text-small text-gray-600 line-clamp-3'>Courses available in multiple languages for diverse learners, ensure understand and apply PRINCE2&reg; principles effectively.</p>
                                </div>
                                <div className="awrding-box p-4 bg-white rounded-lg border-1 border-gray-100">
                                    <div className="logos">
                                        <Image src={Prince2} alt='languages' />
                                    </div>
                                    <h4 className="text-black-400 py-4 font-semibold text-lg">Accredited Training Providers</h4>
                                    <p className='text-small text-gray-600 line-clamp-3'>All courses are delivered by accredited providers ensuring high-quality education and recognized certification.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
            <div className="container">
                <div className="block lg:hidden pt-10">
                    <PriceCardMobile course={course} />
                </div>
            </div>
            {/* Modal and Overlay */}
            {isModalOpen && (
                <ShareModal isOpen={isModalOpen} onClose={handleModalToggle} slug={course.slug} />
            )}
        </section>

    )
}

