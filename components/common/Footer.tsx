"use client";
import React, { useEffect, useState } from 'react';
import FooterLogo from "@/public/images/Footer-logo.svg";
import Image from 'next/image';
import payments from '@/public/images/footer-payment-logos.png';
import {Facebook}  from '@/components/common/Icons';
import supabase from '@/utils/supabase';

interface Course {
  id: number;
  title: string;
  slug: string;
  status: boolean;
}

const Footer = () => {

  const [courses, setCourses] = useState<Course[]>([]);

  // Fetch courses on component mount
  useEffect(() => {
    const fetchCourses = async () => {
      const { data, error } = await supabase
        .from('courses') 
        .select('*')
        .is("status", true);
      
      if (error) {
        console.error('Error fetching courses:', error);
      } else {
        setCourses(data);
      }
    };

    fetchCourses();
  }, []);

  return (
    <footer className="bg-black-500 text-white py-12 overflow-hidden mt-20 footer" id='footer'>
      <div className="container mx-auto mt-8 px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="mb-6">
              <img src={FooterLogo.src} alt="FooterLogo" />
            </div>
            <div className="flex space-x-1 mt-10 md:mt-20">
              <a href="#" className="bg-white text-white rounded-full p-3 hover:bg-gray-200 transition-colors">
                <Facebook />
              </a>
              <a href="#" className="bg-white text-white rounded-full p-3 hover:bg-gray-200 transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" xlinkHref="http://www.w3.org/1999/xlink">
                  <rect width="24" height="24" fill="url(#pattern0_1426_2608)" />
                  <defs>
                    <pattern id="pattern0_1426_2608" patternContentUnits="objectBoundingBox" width="1" height="1">
                      <use xlinkHref="#image0_1426_2608" transform="scale(0.0104167)" />
                    </pattern>
                    <image id="image0_1426_2608" width="96" height="96" xlinkHref="data:image/png;base64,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" />
                  </defs>
                </svg>
              </a>
              <a href="#" className="bg-white text-white rounded-full p-3 hover:bg-gray-200 transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" xlinkHref="http://www.w3.org/1999/xlink">
                  <rect width="24" height="24" fill="url(#pattern0_1426_2611)" />
                  <defs>
                    <pattern id="pattern0_1426_2611" patternContentUnits="objectBoundingBox" width="1" height="1">
                      <use xlinkHref="#image0_1426_2611" transform="scale(0.0104167)" />
                    </pattern>
                    <image id="image0_1426_2611" width="96" height="96" xlinkHref="data:image/png;base64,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" />
                  </defs>
                </svg>
              </a>
              <a href="#" className="bg-white text-white rounded-full p-3 hover:bg-gray-200 transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" xlinkHref="http://www.w3.org/1999/xlink">
                  <rect width="24" height="24" fill="url(#pattern0_1426_2614)" />
                  <defs>
                    <pattern id="pattern0_1426_2614" patternContentUnits="objectBoundingBox" width="1" height="1">
                      <use xlinkHref="#image0_1426_2614" transform="scale(0.0104167)" />
                    </pattern>
                    <image id="image0_1426_2614" width="96" height="96" xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAADtUlEQVR4nO2dy29NQRzHP/TFgoSVKCUeSdOwRiyIhb2VjT9AWmysJNpaIUIsxMLWc2Nja1utWlCJxE4sPEJaEikVqh2ZmBsk5vTMdR5zzvl+kl9yF/feufP9njO/mXvmAUIIIYQQIh0DwAgwDrwB5gFT8/jh6jru6m41KJxNwG1gMQJBTMmx6LToK0r8vcD7CCpuIosPwIG8xd8PfIugsibSsNrsy7PZmYmgkibymAY25mHAnQgqZyoSN7IWfyAh4X4BhoGtQAf1pwPY4ur8xaPJAtCfZaEjCeLvornsBuY82pzOsqBxTyH2Kmg6ox5tHmRZyGtPIbbZaTrbPdq8yrIQ3wi3M8tCKkqnRxurWWb4sr0oSJ92C+gBjgOTwGcX9vUxoJv6YGI0oBd4mvDZKfeeOmBiM6BnCfFb8aQmd4KJzYATAaPGIaqPic2ARwEGPKT6mNgMmA0wwL636lTagE9UHxObAZMBBkxQfUxsBhwPMGCQ6mNi7IZOpRD/sbqh+Tnc6/r5SeKvpx6Y2O6AFt2unz/hEvOsez1YkwFY9AY0BSMDykUGlIwMKBkZUDIyoGSiMyDtKDjv71kBHAKuuX9o7ay1r26O00fgJXAfuAAc/I9n3DKAvw1YBhwF3gYaaGd/nGxjjCID+G3ASuBeG3fPn/HMTTeRAYQJtzwD8VsxHbD4QncAv0QYykj8VtgcsVoGEPRwx2QcV2UApcZ3YLOaIEo14awMoFQDnssASjXADtzWqRdEkGh28chd4BJwCrgCjP2HCYdlAKnFugys8gi2yy20DjXgnAwglVDnU3Qbd7oV7yEG3JIBLCnSWzcjI49Vn7b50kiYZJEukp4jgQa8kAEsKZL96zktOwINeCcDWFKkkJ1L1gYakDSH1feZzAgtILSHkdX3bCA9PW3sAxH6OxtnwJqAOnUV8DsbZ0BXQJ3sswMZUJCRPmSADKhXExSK7gAZkA7dAagXZNQEKQf40DgAJeFUV4R6QW2iJIySsFESVhL2oSSMknCqK0JJuE2UhFESNkrCOT7xqTi5J2Hfxq1N2Kw7io1bfVsX213Em862IrYunvAUos274UwRm3ePJsxAtlu4N5U9CdvXDxd1gMOcM2hbQzbz7nB1HU0QP/MDHHCzg0MHWE2N6+RAn1s7W3blTOQxHThDLwh7RJOOsaKcY6xa6CA3/in+TBEHubWw52TddMnGNDwW3LFVuTU7SfS704LG3GCtCYd5zru6jrm6Z97bEUIIIYQQQgghhBDUnp+yhDy3Wf8MVwAAAABJRU5ErkJggg==" />
                  </defs>
                </svg>
              </a>
              <a href="#" className="bg-white text-white rounded-full p-3 hover:bg-gray-200 transition-colors">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" xlinkHref="http://www.w3.org/1999/xlink">
                  <rect width="24" height="24" fill="url(#pattern0_1426_2617)" />
                  <defs>
                    <pattern id="pattern0_1426_2617" patternContentUnits="objectBoundingBox" width="1" height="1">
                      <use xlinkHref="#image0_1426_2617" transform="scale(0.0104167)" />
                    </pattern>
                    <image id="image0_1426_2617" width="96" height="96" xlinkHref="data:image/png;base64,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" />
                  </defs>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4 lg:mb-10 text-white">Our Courses</h3>
            <ul className="space-y-2 text-sm text-white">
            {courses.map(course => (
              <li key={course.id}><a href={`/courses/${course.slug}`}>{course.title}</a></li> 
            ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 lg:mb-10">Support</h3>
            <ul className="space-y-2 text-sm text-white">
              <li><a href="/faq">FAQ</a></li>
              <li><a href="/contact-us">Contact us</a></li>
              <li><a href="/about-us">About Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 lg:mb-10">Contact Info</h3>
            <ul className='space-y-2'>
            <li className="text-sm text-white">169 Great Portland Street, 5th Floor, London, W1W 5PF</li>
            <li className="text-sm text-white" >info@prince2.org</li>
            <li className="text-sm text-white">020 3885 6510</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row border-t border-white/20 md:justify-between justify-between md:items-center font-medium text-sm">
          <div className="grid lg:flex items-center gap-2 md:w-7/12">
            <p>Copyright © 2024 prince2.org</p>
            <ul className="lg:list-disc lg:pl-5 lg:flex lg:space-x-6 mt-4 mb-4 lg:mb-0 md:mt-0 list-inside">
              <li className="hover:text-white cursor-pointer"><a href="/privacy-policy">Privacy policy</a></li>
              <li className="hover:text-white cursor-pointer"><a href="/terms-and-condition">Terms & Conditions</a></li>
            </ul>
          </div>
          <div className="flex justify-start md:justify-end mt-4 md:mt-0">
            <Image src={payments} alt='payments' />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
