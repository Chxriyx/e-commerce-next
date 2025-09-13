
import Hero from '@/components/pages/contact/Hero';
import React from 'react'
import { NextUIProvider } from '@nextui-org/react'
import Partners from '@/components/pages/contact/partners';
import Connect from '@/components/pages/contact/Connect';

function page() {
    return (
        <NextUIProvider>
            <Hero />
            <Partners/>
            <Connect/>
        </NextUIProvider>
    )
}

export default page