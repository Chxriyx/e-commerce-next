'use client'
import CheckoutButton from '@/components/common/CheckoutButton';
import { useCurrency } from '@/components/common/CurrencyContex';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import 'react-phone-number-input/style.css';
import EnquireModal from './CourseComponents/EnquireModal';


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

const PriceCardMobile: React.FC<Props> = ({ course }) => {
    const [coupon, setCoupon] = useState<string>(course.coupon_code);
    const [isCopied, setIsCopied] = useState(false);
    const [timeLeft, setTimeLeft] = useState<string>('0d 0h 0m 0s');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { currencySymbol, convertPrice } = useCurrency();

    const handleCopy = () => {
        navigator.clipboard.writeText(coupon);
        setIsCopied(true);
        setTimeout(() => {
            setIsCopied(false);
        }, 3000);
    };

    // Function to calculate time remaining and format it
    const calculateTimeLeft = () => {
        const endDate = new Date(course.promo_end_date_and_time);
        const now = new Date();
        const diff = endDate.getTime() - now.getTime();

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        //if time is less than 0
        if (diff < 0) {
            return '0d 0h 0m 0s';
        }

        return `${days}d ${hours}h ${minutes}m ${seconds}s`;
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);
        // Cleanup the interval on component unmount
        return () => clearInterval(interval);
    }, [course.promo_end_date_and_time]);

    const handleModalToggle = () => {
        setIsModalOpen(!isModalOpen);  // Toggle modal state
    };
    return (
        <div>
            <div className="bg-white rounded-xl my-10 lg:bg-transparent shadow-light-shadow py-6 px-4 border-ash-100 border">
                <div className="">
                    <div className="flex gap-3 items-end">
                        {/* Hardcoded sale and regular prices */}
                        <span className="text-3xl font-semibold text-black-900">{currencySymbol} {convertPrice(course.sale_price)}</span>
                        {(course.regular_price) != null && (
                            <span className="line-through text-gray-550 text-base font-semibold">{currencySymbol} {convertPrice(course.regular_price)}</span>
                        )}
                        {(timeLeft != '0d 0h 0m 0s') && (course.offer_percentage) != null && (
                            <span className="bg-purple-900 px-2 py-1 rounded text-purple-350 text-base font-semibold">{course.offer_percentage}% OFF!</span>
                        )}
                    </div>

                    {(timeLeft != '0d 0h 0m 0s') && (
                        <div className="flex items-center gap-2 mt-4">
                            <div className="">
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <g clipPath="url(#clip0_369_1480)">
                                        <path d="M9.0002 16.7602C12.6269 16.7602 15.5668 13.8202 15.5668 10.1936C15.5668 6.56692 12.6269 3.62695 9.0002 3.62695C5.37356 3.62695 2.43359 6.56692 2.43359 10.1936C2.43359 13.8202 5.37356 16.7602 9.0002 16.7602Z" stroke="#F04706" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M1.23926 3.62711C2.07773 2.65317 3.08984 1.84348 4.22408 1.23926" stroke="#F04706" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M16.7602 3.62711C15.9217 2.65317 14.9096 1.84348 13.7754 1.23926" stroke="#F04706" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M9 6.6123V10.1941H11.9848" stroke="#F04706" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_369_1480">
                                            <rect width="18" height="18" fill="white" />
                                        </clipPath>
                                    </defs>
                                </svg>
                            </div>
                            <span className='text-sm font-medium text-orange-100'> Offer Ends in {timeLeft}.</span>
                        </div>
                    )}

                    <div className="mt-5">
                        <CheckoutButton productId={course.product_id} text='Buy now' slug={course.slug} salePrice={course.sale_price} />

                        <button
                            onClick={handleModalToggle}
                            className="w-full bg-white text-sm font-medium text-black border border-black-600 p-2.5 mt-3 cursor-pointer rounded-md"
                        >
                            Enquire Now
                        </button>
                    </div>

                    {/* Static text */}
                    <p className="text-center text-gray-350 text-sm font-normal mt-3">14 days money back guarantee</p>

                    <div className="mt-6 grid grid-cols-3 items-center text-gray-100">
                        <hr className="border-ash-100" />
                        <p className="text-center text-base text-gray-350 font-normal">Or</p>
                        <hr className="border-ash-100" />
                    </div>

                    <p className="mt-7 text-gray-350 text-sm font-normal">Explore our Corporate and In-House Training to upskill and reskill your teams.</p>
                    <Link href="/prince2-for-business">
                        <button className="w-full bg-white text-sm font-medium text-black border border-black-600 p-2.5 mt-5 cursor-pointer rounded-md">Skill up your team</button>
                    </Link>
                    {coupon && (
                        <div className="mt-6">
                            <form>
                                {!isCopied ? (
                                    <div className="relative">
                                        <input
                                            type="search"
                                            id="default-search"
                                            className="block w-full p-4 text-base !text-gray-650 border !border-ash-100 rounded-lg font-semibold !bg-white focus:ring-primary-light focus:border-primary-light dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-light dark:focus:border-primary-light"
                                            placeholder="ST4MT73124"
                                            required
                                            value={coupon}
                                        />
                                        <button
                                            type="button"
                                            onClick={handleCopy}
                                            className="text-white absolute end-2.5 bottom-2.5 bg-black-400 font-bold rounded-lg text-sm px-4 py-2"
                                        >
                                            Copy
                                        </button>
                                    </div>
                                ) : (
                                    <div className="relative">
                                        <input
                                            type="search"
                                            id="copied-search"
                                            className="block w-full p-4 text-base !text-gray-650 border animated-border rounded-lg font-semibold !bg-white focus:ring-primary-light focus:border-primary-light"
                                            placeholder="ST4MT73124"
                                            required
                                            value="✔️ Coupon copied"
                                        />
                                    </div>
                                )}
                            </form>
                        </div>
                    )}
                </div>
            </div>
            {isModalOpen && (
                <EnquireModal isOpen={isModalOpen} onClose={handleModalToggle} course={course} />
            )}
        </div>

    )
}

export default PriceCardMobile
