'use client'
import React from 'react'
import Image from 'next/image'

export default function Latest() {
    const posts = [
        {
            id: 1, img: '/Images/post1.jpg', topic: '10 Must-Read Books of the Year: Our Top Picks!', para: 'Dive into the world of cutting-edge technology with our latest blog post, where we highlight five essential gadge.'
        },
        {
            id: 2, img: '/Images/post2.jpg', topic: 'The Fascinating Realm of Science Fiction', para: 'Explore the intersection of technology and sustainability in our latest blog post. Learn about the innovative '
        },
        {
            id: 3, img: '/Images/post3.jpg', topic: 'Finding Love in the Pages of a Book', para: 'Stay ahead of the curve with our insightful look into the rapidly evolving landscape of wearable technology.'
        },
        {
            id: 4, img: '/Images/post4.jpg', topic: 'Reading for Mental Health: How Books Can Heal and Inspire', para: "In today's remote work environment, productivity is key. Discover the top apps and tools that can help you stay"
        }
    ];
    return (
        <div className='w-full pt-31.5 pb-31.5'>
            <div className='max-w-7xl mx-auto'>
                <div className='flex group justify-between items-center mb-4'>
                    <h3 className='text-[33.6px] text-[#272727] tracking-[1.008px] leading-[115%] font-semibold'>Latest posts</h3>
                    <a href="" className=' group-hover:bg-[#272727] transition-colors duration-500 ease-out font-medium tracking-[1.44px] bg-[#F86D72] text-white text-[16px] px-10 py-3 rounded-[200px] cursor-pointer'>View All</a>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 '>
                    {
                        posts.map((data, i) => (
                            <div key={i} className='mb-4 px-3'>
                                <Image src={data.img} alt={data.topic} width={306} height={198} priority className='rounded-3xl' />
                                <a href="" className='text-[#F86D72] text-[16px]'>Books</a>
                                <div className='group'>
                                <h4 className='mb-2 text-[#272727] cursor-pointer w-full max-w-65.75 text-[22.4px] tracking-[0.672px] group-hover:text-[#F86D72] transition-colors duration-300 ease-out font-semibold leading-[115%]'>10 Must-Read Books Of the Year: Our Top Picks!</h4>
                                </div>
                                <p className='mb-2 w-full max-w-76.5 text-[#272727] text-[18px] tracking-[0.16px] '>
                                    {data.para}
                                    <span className='text-[#00000080] underline text-[18px]'>Read More</span>
                                </p>

                            </div>
                        ))
                    }

                </div>
            </div>

        </div>
    )
}
