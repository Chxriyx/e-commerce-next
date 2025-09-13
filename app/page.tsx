import CourseSection from '@/components/pages/home/Courses'
import DownloadGuide from '@/components/pages/home/DownloadGuide'
import Hero from '@/components/pages/home/Hero'
import ScrollerTabs from '@/components/pages/home/ScrollerTabs'
import Testimonial from '@/components/pages/home/Testimonial'
import { NextUIProvider } from '@nextui-org/react'
import React from 'react'

function page() {
  return (
    <NextUIProvider>
      <Hero />
      <CourseSection />
      <ScrollerTabs />
      <DownloadGuide />
      <Testimonial />
    </NextUIProvider>
  )
}

export default page
