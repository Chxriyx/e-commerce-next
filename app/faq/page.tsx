import Hero from '@/components/pages/faq/Hero';
import React from 'react'
import { NextUIProvider } from '@nextui-org/react'
import Faqs from '@/components/pages/faq/Faqs';


function page() {
    return (
        <NextUIProvider>
            <Hero />
            <Faqs />
        </NextUIProvider>
    )
}

export default page