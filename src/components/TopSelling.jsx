'use client'
import React from 'react'
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FaStar } from "react-icons/fa";
import { CiShoppingCart, CiHeart } from "react-icons/ci";
import Image from 'next/image';
import useStore from '@/store/useStore';  

import 'swiper/css';
import 'swiper/css/navigation';

export default function TopSelling() {
    const { addToCart, toggleWishlist, wishlist } = useStore();

    const details = [
        { id: 1, img: '/Images/item1.png', title: 'Heartland Stars', para: 'Lauren Asher', price: '$870', discount: '10% off' },
        { id: 2, img: '/Images/item2.png', title: 'Heavenly Bodies', para: 'Lauren Asher', price: '$870', discount: null },
        { id: 3, img: '/Images/item3.png', title: 'His Saving Grace', para: 'Lauren Asher', price: '$870', discount: '10% off' },
        { id: 4, img: '/Images/item4.png', title: 'My Dearest Darkest', para: 'Lauren Asher', price: '$870', discount: null },
        { id: 5, img: '/Images/item5.png', title: 'The Story Of Success', para: 'Lauren Asher', price: '$870', discount: null },
        { id: 6, img: '/Images/item6.png', title: 'House of Sky Breath', para: 'Lauren Asher', price: '$870', discount: null },
    ];

    return (
        <div className='w-full py-20 bg-white'>
            <div className='max-w-7xl mx-auto px-4'>
                <div className='flex justify-between items-center mb-10'>
                    <h3 className='text-[33.6px] tracking-tight font-semibold text-[#272727]'>Best selling items</h3>
                    <a href="#" className='px-8 py-3 bg-[#F86D72] text-white rounded-full hover:bg-[#272727] transition-all'>
                        View All
                    </a>
                </div>

                <Swiper
                    modules={[Navigation]}
                    spaceBetween={20}
                    slidesPerView={1}
                    navigation={true}
                    breakpoints={{
                        640: { slidesPerView: 2 },
                        768: { slidesPerView: 3 },
                        1024: { slidesPerView: 5 },
                    }}
                    className='product-swiper'
                >
                    {details.map((slide) => {
                        const isInWishlist = wishlist.some((item) => item.id === slide.id);

                        return (
                            <SwiperSlide key={slide.id}>
                                <div className='group cursor-pointer p-4 border-[#E3E3E3] border rounded-lg transition-all'>
                                    <div className='relative w-full h-72 rounded-sm bg-[#F9F9F9] overflow-hidden'>
                                        {slide.discount && (
                                            <span className='absolute top-2 left-2 z-20 bg-[#F86D72] text-white text-[10px] font-bold px-2 py-1 rounded uppercase'>
                                                {slide.discount}
                                            </span>
                                        )}

                                        <Image src={slide.img} alt={slide.title} fill className='object-cover p-2' />

                                        <div className='absolute bottom-0 left-0 w-full flex justify-center gap-3 translate-y-12 opacity-0 transition-all duration-500 ease-out group-hover:-translate-y-6 group-hover:opacity-100 z-30'>
                                            <button 
                                                onClick={(e) => { e.stopPropagation(); addToCart(slide); }}
                                                className='w-11 h-11 rounded-full bg-[#272727] text-white flex items-center justify-center text-xl hover:bg-[#F86D72] transition-colors shadow-xl'
                                            >
                                                <CiShoppingCart />
                                            </button>
                                            <button 
                                                onClick={(e) => { e.stopPropagation(); toggleWishlist(slide); }}
                                                className={`w-11 h-11 rounded-full flex items-center justify-center text-xl transition-colors shadow-xl ${isInWishlist ? 'bg-[#F86D72] text-white' : 'bg-[#272727] text-white hover:bg-[#F86D72]'}`}
                                            >
                                                <CiHeart />
                                            </button>
                                        </div>
                                    </div>

                                    <div className='mt-4 space-y-1 text-left'>
                                        <h6 className='text-[18px] font-bold text-[#272727] group-hover:text-[#F86D72] transition-colors'>{slide.title}</h6>
                                        <div className='flex items-center justify-between'>
                                            <p className='text-gray-400 text-[14px]'>{slide.para}</p>
                                            <div className='flex gap-0.5 text-[#FFC107]'>
                                                {[...Array(5)].map((_, i) => <FaStar key={i} size={11} />)}
                                            </div>
                                        </div>
                                        <span className='text-[#F86D72] text-[19px] font-bold'>{slide.price}</span>
                                    </div>
                                </div>
                            </SwiperSlide>
                        )
                    })}
                </Swiper>
            </div>
        </div>
    )
}