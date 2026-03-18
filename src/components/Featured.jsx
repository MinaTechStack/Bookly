'use client'
import React from 'react'
import Image from 'next/image'
import { FaStar } from "react-icons/fa";


export default function () {
    const prodData = [
        {
            id: 1,
            img1: '/Images/fe1.png',
            title: 'Featured',
            sub: 'Echoes of the Ancients',
            img2: '/Images/item1.png',
            sub1: 'The Midnight Garden',
            img3: '/Images/item2.png',
            sub3: 'Shadow of the Serpent'
        },
        {
            id: 2,
            img1: '/Images/item3.png',
            title: 'Latest Items',
            sub: 'Whispering Winds',
            img2: '/Images/item4.png',
            sub1: 'The Forgotten Realm',
            img3: '/Images/item5.png',
            sub3: 'Moonlit Secrets'
        },
        {
            id: 3,
            img1: '/Images/item7.png',
            title: 'Best reviewed',
            sub: 'Whispering Winds',
            img2: '/Images/item8.png',
            sub1: 'Starlight Sonata',
            img3: '/Images/item9.png',
            sub3: 'Tales Of the Enchanted Forest'
        },
        {
            id: 4,
            img1: '/Images/item10.png',
            title: 'On Sale',
            sub: 'The Phoenix Chronicles',
            img2: '/Images/item11.png',
            sub1: 'Dreams of Avalon',
            img3: '/Images/item12.png',
            sub3: 'Legends of the Dragon Isles'
        }
    ];
    return (
        <div className='w-full pt-31.5 pb-31.5 '>
            <div className='max-w-7xl mx-auto '>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
                    {
                        prodData.map((items, i) => (
                            <div key={i} className='p-6 border border-[#E3E3E3] rounded-3xl'>
                                <div className='mb-5 mt-2 overflow-hidden'>
                                    <h3 className='font-semibold tracking-[1.008px] leading-[115%] text-[33.6px] text-[#272727]'>{items.title}</h3>

                                </div>
                                <div>
                                    <div className='flex'>
                                        <div className='min-h-22.5'>
                                            <Image src={items.img1} alt={items.title} width={63} height={90} priority className='shadow-(0,0,0,0.075)' />

                                        </div>
                                        <div className='group ms-4'>
                                            <h6 className='font-bold text-[17.6px] cursor-pointer tracking-[1.008px] leading-[115%] text-[#272727] group-hover:text-[#F86D72] transition-colors duration-300 ease-out'>{items.sub}</h6>
                                            <div className='flex'>
                                                <p className='my-2 me-2 text-[16px] text-black/50'>Lauren <br /> Asher</p>
                                                <div className='flex items-center gap-0.5 text-[#FFC107]'>
                                                    {[...Array(5)].map((_, i) => (
                                                        <FaStar key={i} size={12} />
                                                    ))}
                                                </div>

                                            </div>
                                            <span className='font-bold mb-2 text-[20px] text-[#f86d72]'>$870</span>

                                        </div>

                                    </div>
                                    <hr className='m-5 text-[#e3e3e3] border opacity-[1]'></hr>
                                    <div className='flex'>
                                        <div className='min-h-22.5'>
                                            <Image src={items.img2} alt={items.title} width={63} height={90} priority className='shadow-(0,0,0,0.075)' />

                                        </div>
                                        <div className='group ms-4'>
                                            <h6 className='font-bold text-[17.6px] cursor-pointer tracking-[1.008px] leading-[115%] text-[#272727] group-hover:text-[#F86D72] transition-colors duration-300 ease-out'>{items.sub1}</h6>
                                            <div className='flex'>
                                                <p className='my-2 me-2 text-[16px] text-black/50'>Lauren <br /> Asher</p>
                                                <div className='flex items-center gap-0.5 text-[#FFC107]'>
                                                    {[...Array(5)].map((_, i) => (
                                                        <FaStar key={i} size={12} />
                                                    ))}
                                                </div>

                                            </div>
                                            <span className='font-bold mb-2 text-[20px] text-[#f86d72]'>$870</span>

                                        </div>

                                    </div>
                                    <hr className='m-5 text-[#e3e3e3] border opacity-[1]'></hr>
                                    <div className='flex'>
                                        <div className='min-h-22.5'>
                                            <Image src={items.img3} alt={items.title} width={63} height={90} priority className='shadow-(0,0,0,0.075)' />

                                        </div>
                                        <div className='group ms-4'>
                                            <h6 className='font-bold text-[17.6px] cursor-pointer tracking-[1.008px] leading-[115%] text-[#272727] group-hover:text-[#F86D72] transition-colors duration-300 ease-out'>{items.sub3}</h6>
                                            <div className='flex'>
                                                <p className='my-2 me-2 text-[16px] text-black/50'>Lauren <br /> Asher</p>
                                                <div className='flex items-center gap-0.5 text-[#FFC107]'>
                                                    {[...Array(5)].map((_, i) => (
                                                        <FaStar key={i} size={12} />
                                                    ))}
                                                </div>

                                            </div>
                                            <span className='font-bold mb-2 text-[20px] text-[#f86d72]'>$870</span>

                                        </div>

                                    </div>

                                </div>
                            </div>
                        ))
                    }

                </div>

            </div>

        </div>
    )
}
