import Hero from '@/components/pages/aboutus/Hero';
import Story from '@/components/pages/aboutus/Story';
import React from 'react'
import { NextUIProvider } from '@nextui-org/react'
import Offer from '@/components/pages/aboutus/Offer';
import Testimonial from '@/components/pages/home/Testimonial'

function page() {
    return (
        <NextUIProvider>
            <Hero />
            <Story />
            <Offer />
            <Testimonial />
        </NextUIProvider>
    )
}

export default page