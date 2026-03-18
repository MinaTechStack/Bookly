'use client'

import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import { FaStar } from "react-icons/fa";

const reviewsData = [
    { id: 1, name: "Roman", rating: 5, text: "I stumbled upon this bookstore while visiting the city, and it instantly became my favorite spot. The cozy atmosphere, friendly staff, and wide selection of books make every visit a delight!" },
    { id: 2, name: "Sarah", rating: 5, text: "As an avid reader, I'm always on the lookout for new releases, and this bookstore never disappoints. They always have the latest titles, and their recommendations have introduced me to some incredible reads!" },
    { id: 3, name: "Michael", rating: 4, text: "I ordered a few books online from this store, and I was impressed by the quick delivery and careful packaging. It's clear that they prioritize customer satisfaction, and I'll definitely be shopping here again!" },
    { id: 4, name: "Elena", rating: 5, text: "I stumbled upon this tech store while searching for a new laptop, and I couldn't be happier with my experience! The staff was incredibly knowledgeable and guided me through the process of choosing  the perfect device for my needs. Highly recommended!" },
    { id: 5, name: "David", rating: 5, text: "I stumbled upon this tech store while searching for a new laptop, and I couldn't be happier with my experience! The staff was incredibly knowledgeable and guided me through the process of choosing  the perfect device for my needs. Highly recommended!" }
];

export default function Reviews() {
    return (
        <div
            className="w-full min-h-150 bg-cover bg-center py-20 flex items-center"
            style={{ backgroundImage: 'url("/Images/reviewbg.jpg")' }}
        >
            <div className='max-w-7xl mx-auto w-full px-4'>
                <h3 className="text-center text-[33.6px] font-semibold text-[#272727] mb-4 tracking-[1.008px] leading-115%">
                    Customers Reviews
                </h3>

                <Swiper
                    navigation={true}
                    modules={[Navigation]}
                    className="mySwiper review-slider"
                >
                    {reviewsData.map((slide,i) => (
                        <SwiperSlide key={slide.id}>
                            <div key={i} className="flex justify-center px-12 md:px-24">
                                <div className="bg-white p-5 md:p-12 rounded-lg shadow-sm max-w-2xl w-full text-left">
                                    <p className="text-[#272727] leading-relaxed mb-6 text-[18px] font-normal md:text-base">
                                        "{slide.text}"
                                    </p>

                                    <div className="flex flex-col gap-1">
                                        <div className="flex text-[#FFC107] gap-0.5">
                                            {[...Array(slide.rating)].map((_, i) => (
                                                <FaStar key={i} size={14} />
                                            ))}
                                        </div>
                                        <span className="font-medium text-[#272727] text-lg">
                                            {slide.name}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    )
}