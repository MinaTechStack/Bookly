'use client'
import React from 'react'
import Image from 'next/image'
import { CiInstagram } from "react-icons/ci";

export default function Instagram() {
    const news = [
        {
            id: 1, img: '/Images/insta1.jpg', text: 'insta1',
        },
        {
            id: 2, img: '/Images/insta2.jpg', text: 'insta2',
        },
        {
            id: 3, img: '/Images/insta3.jpg', text: 'insta3',
        },
        {
            id: 4, img: '/Images/insta4.jpg', text: 'insta4',
        },
        {
            id: 5, img: '/Images/insta5.jpg', text: 'insta5',
        },
        {
            id: 6, img: '/Images/insta6.jpg', text: 'insta5',
        }
    ];
    return (
        <div className='w-full'>
            <div className='max-w-7xl mx-auto'>
                <div className='mb-4 text-center'>
                    <h3 className='text-[33.6px] text-[#272727] tracking-[1.008px] leading-[115%] font-semibold'>Instagram</h3>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-3 md:gap-4'>
                    {
                        news.map((dat, i) => (
                            <div key={dat.id} className='group w-full'>
                                <a href="" className='relative block w-full aspect-square overflow-hidden rounded-2xl'>
                                    <div className='absolute inset-0 flex justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-out z-10'>
                                        <CiInstagram size={25} className='text-[#f8f8f8]' />
                                    </div>
                                    <Image
                                        src={dat.img}
                                        alt={dat.text}
                                        fill
                                        sizes='(max-width: 400px) 50vw, (max-width: 1024px) 33vw, 16vw'
                                        className='object-cover rounded-2xl'
                                        priority
                                    />
                                </a>
                            </div>
                        ))
                    }

                </div>

            </div>

        </div>
    )
}
