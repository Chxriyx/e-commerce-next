import Hero from '@/components/pages/terms/Hero';
import React from 'react'
import { NextUIProvider } from '@nextui-org/react'
import Content from '@/components/pages/terms/Content';


function page() {
    return (
        <NextUIProvider>
            <Hero />
            <Content />
        </NextUIProvider>
    )
}

export default page