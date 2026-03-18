import React from 'react'
import Image from 'next/image'

export default function Categories() {
    const features = [
        {
            id: 1, img: '/Images/category1.jpg', text: 'Romance'
        },
        {
            id: 2, img: '/Images/category2.jpg', text: 'Lifestyle'
        },
        {
            id: 3, img: '/Images/category3.jpg', text: 'Lifestyle'
        }
    ];

    return (
        <div className='w-full pb-31.5'>
            <div className='max-w-7xl mx-auto'>
                <div className='mb-4 overflow-hidden'>
                    <h3 className='text-[33.6px] flex items-center tracking-[1.008px] font-semibold text-[#272727]'>Categories</h3>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                    {
                        features.map((items, i) => (
                            <div key={i} className='mb-4 relative'>
                                <a href="">
                                    <Image src={items.img} width={416} height={208} alt={items.text} className='rounded-2xl' priority />
                                </a>
                                <h6 className='absolute cursor-pointer bottom-0 m-4 py-2 px-3 text-white max-w-max rounded-2xl bg-[#f86d72] text-[17.6px] font-semibold tracking-[0.528px] leading-[115%]'>
                                    <a href="">{items.text}</a>
                                </h6>
                            </div>
                        ))
                    }


                </div>
            </div>

        </div>
    )
}
