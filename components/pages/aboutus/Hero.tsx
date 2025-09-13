'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import ReactPlayer from 'react-player';
import { IoCloseOutline } from 'react-icons/io5';
import contactBg from "@/public/images/contactBg.png";
import videoplayerThumbnail from '@/public/images/videoplayerThumbnail.png';
import button from '@/public/images/playbtn.png';

const Hero: React.FC = () => {
    const [modal, setModal] = useState(false);
    const [videoUrl, setVideoUrl] = useState<string>('');
    const [videoLoading, setVideoLoading] = useState(true);
    const [isClosing, setIsClosing] = useState(false);
    const [hasOpenedOnce, setHasOpenedOnce] = useState(false);

    const openModal = (url: string) => {
        setVideoUrl(url);
        setVideoLoading(true);
        setModal(true);
        setHasOpenedOnce(true);
    };

    const closeModal = () => {
        setIsClosing(true);
        setTimeout(() => {
            setModal(false);
            setIsClosing(false);
            setVideoUrl('');
        }, 500); // This should match the animation duration
    };

    useEffect(() => {
        if (!modal) {
            setVideoUrl('');
        }
    }, [modal]);

    return (
        <div>
            <div className="bg-white py-8 lg:py-16">
                <div className="container">
                    <div className="lg:grid grid-cols-1 lg:grid-cols-12 gap-10 lg:flex items-center">
                        <div className="lg:col-span-6">
                            <div className="">
                                <h6 className='text-base font-medium text-purple-800 uppercase'>ABOUT PRINCE2®.ORG</h6>
                                <h2 className='text-3xl sm:text-5xl font-semibold text-black-600 mt-3'>Transforming Project Management Education</h2>
                                <p className='text-lg sm:text-lg font-normal text-gray-350 mt-7'>At Prince2.org, we’re redefining how you learn PRINCE2®. With interactive and gamified lessons, our courses blend the latest technology with proven methods, giving you the tools to advance your project management career. </p>
                            </div>
                        </div>
                        <div className="lg:col-span-6 mt-10 lg:mt-0">
                            <div className="relative">
                                <Image src={videoplayerThumbnail} alt='videoplayerThumbnail' className='' />
                                <button onClick={() => openModal('https://s3.eu-west-2.amazonaws.com/imperiallearning.co.uk/promo-video/Imperial+learning+Portfolio+01.mp4')} className="hidden play-button w-20 h-20 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer">
                                    <Image src={button} alt='button' className='' />
                                    <div className="wave-container absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                        <div className="wave"></div>
                                        <div className="wave"></div>
                                        <div className="wave"></div>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>
                    {modal && (
                        <div className="modal fixed top-0 left-0 w-full h-full flex justify-center items-center z-[9999]">
                            <div
                                className={`modal-overlay fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 z-[1] ${isClosing ? 'animate-fadeOut' : 'animate-fadeIn'}`}
                                onClick={closeModal}
                            ></div>
                            <div className={`modal-content relative bg-white p-0 rounded-lg w-4/5 max-w-[800px] z-[2] ${isClosing ? 'animate-scaleOut' : 'animate-scaleIn'}`}>
                                <IoCloseOutline
                                    className="modal-close absolute top-[10px] right-[10px] cursor-pointer text-xl text-black-900 z-[1000] bg-white rounded-full flex justify-center items-center border"
                                    onClick={closeModal}
                                />
                                <div className="video-player-container relative w-full">
                                    {(videoLoading || !hasOpenedOnce) && (
                                        <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
                                            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-gray-900"></div>
                                        </div>
                                    )}
                                    <ReactPlayer
                                        url={videoUrl}
                                        width="100%"
                                        height="100%"
                                        controls
                                        playing={!videoLoading}
                                        onReady={() => setVideoLoading(false)}
                                        onBuffer={() => setVideoLoading(true)}
                                        onBufferEnd={() => setVideoLoading(false)}
                                        config={{
                                            file: {
                                                attributes: {
                                                    style: { opacity: videoLoading ? 1 : 1, transition: 'opacity 0.9s ease-in-out' }
                                                }
                                            }
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Hero;
