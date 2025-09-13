import Success from '@/components/pages/success/Success';
import React from 'react'
import { NextUIProvider } from '@nextui-org/react'

function page() {
    return (
        <NextUIProvider>
            <Success />
        </NextUIProvider>
    )
}

export default page