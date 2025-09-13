import React from 'react'
import Image from 'next/image'
import contactBg from "@/public/images/contactBg.png";
import contactHeroImg from '@/public/images/contactHeroImg.png'
import { EnquireForm } from './EnquireForm';

export default function Hero() {
  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="col-span-1 lg:col-span-6 flex justify-center mt-8 md:mt-16 px-6 xl:px-0">
          <div className="max-w-4xl lg:max-w-xl">
            <h6 className='text-base font-medium text-purple-800 uppercase'>Get in Touch with Prince2.org </h6>
            <h2 className='text-3xl sm:text-5xl font-semibold text-black-600 mt-3'>Your Path to Project Management Success Begins Here </h2>
            <p className='text-lg sm:text-lg font-normal text-gray-350 mt-7'>We’re here to help with all your questions, whether you’re looking for more information on our courses, need learner support, or want to explore partnership opportunities. Reach out, and let’s connect! </p>
            <div className="">
              <Image src={contactHeroImg} alt='contactHeroImg' className='mt-10' />
            </div>
          </div>
        </div>
        <div className="col-span-1 lg:col-span-6 py-16 contactBg px-6 xl:px-0" style={{ backgroundImage: `url(${contactBg.src})` }}>
          <div className="text-center xl:w-3/5 mx-auto">
            <div className="bg-alabaster-50 my-0 mx-auto p-4 sm:p-7 rounded-xl">
              <EnquireForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
