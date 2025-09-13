import Hero from '@/components/pages/privacy/Hero';
import React from 'react'
import { NextUIProvider } from '@nextui-org/react'
import Content from '@/components/pages/privacy/Content';


function page() {
    return (
        <NextUIProvider>
            <Hero />
            <Content/>
        </NextUIProvider>
    )
}

export default page