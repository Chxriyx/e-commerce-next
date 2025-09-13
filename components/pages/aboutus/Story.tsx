import React from 'react'

const data = [
    {
        title: "Our Vision",
        subtitle: "Redefining Project Management Training",
        content: "At Prince2.org, we envision a world where project management education is more than just a course—it’s a dynamic learning experience. We blend interactive technology with traditional methods to ensure you master PRINCE2® in an engaging way that sticks."
    },
    {
        title: "Our Approach",
        subtitle: "Innovative Learning for Real-World Impact",
        content: "We believe in making learning fun and practical. Our interactive and gamified courses are designed to keep you motivated and ensure that you can apply what you’ve learned to real-world projects. We aim to make project management education not just effective but enjoyable."
    }
];

function Story() {
    return (
        <div>
            <div className="bg-black-600 py-20">
                <div className="container">
                    <div className="lg:w-3/5">
                        <h6 className='text-base font-medium text-white uppercase'>Our story</h6>
                        <h2 className='text-3xl sm:text-5xl font-semibold text-white mt-3 uppercase'>A Fresh Approach to Learning </h2>
                        <p className='text-lg sm:text-lg font-normal text-white mt-7'>At Prince2.org, we’re passionate about making PRINCE2® training engaging and effective. Our mission is to transform project management education into an experience that’s not only informative but also enjoyable and directly applicable to real-world projects. We’re dedicated to helping professionals around the globe gain the skills and confidence to succeed.</p>
                    </div>
                    <div className="mt-16">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {data.map((item, index) => (
                                <div key={index} className="bg-ash-900 px-6 lg:px-12 py-6 lg:py-16 rounded-lg">
                                    <h3 className="text-lg sm:text-2xl font-semibold text-white mb-2">{item.title}</h3>
                                    <p className="text-base sm:text-lg font-medium text-ash-300">{item.subtitle}</p>
                                    <p className="text-sm sm:text-lg font-normal text-ash-200 mt-7">{item.content}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Story
