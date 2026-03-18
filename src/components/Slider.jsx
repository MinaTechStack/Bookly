'use client'
import React from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules'; 


export default function Slider() {

     const sliderData = [
    {
      title: "The Fine Print Book Collection",
      sub: "Best Offer Save 30%. Grab it now!",
      img: "/Images/banner1.png",
      text:'Collection'
    },
    {
      title: "How Innovation works",
      sub: "Discount available. Grab it now!",
      img: "/Images/banner2.png",
      text:'Product'
    },
    {
      title: "Your Heart is the Sea",
      sub: "Limited stocks available. Grab it now!",
      img: "/Images/banner3.png",
      text:'Collection'
    }
  ];
  return (
    <div
      className="w-full bg-cover bg-center"
      style={{ backgroundImage: 'url("/Images/bannerbg.jpg")' }}
    >
     <div className='max-w-7xl mx-auto'>
       <Swiper
        navigation={true}
        modules={[Navigation]} 
        className="mySwiper h-125 md:h-162"
      >
        {sliderData.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full  flex items-center">
              <div className="max-w-6xl mx-auto w-full px-10 md:px-15 flex flex-col md:flex-row items-center justify-around gap-5">
                <div className="flex-1 w-full max-w-131.5 text-left space-y-3 order-2 md:order-1">
                  <h2 className="text-4xl mb-1.25 md:[40px] lg:text-[57.6px] font-semibold leading-[115%] text-[#272727] tracking-[1.758px]">
                    {slide.title || "Default Title"}
                  </h2>
                  <p className="text-[#272727] tracking-[0.16px] mb-4 text-[18px]">
                    {slide.sub}
                  </p>
                  <button className="bg-[#F86D72] hover:bg-[#272727] cursor-pointer text-white px-10 py-4 rounded-full text-[16px] tracking-[1.44px] font-semibold transition-all shadow-md">
                    Shop<span className='ml-2'>{slide.text}</span>
                  </button>
                </div>

                <div className="flex-1 flex justify-center md:justify-end order-1 md:order-2">
                  <div className="h-150 relative w-80 md:[336px] lg:w-159 md:h-140 lg:h-162">
                    <Image
                      src={slide.img}
                      alt={slide.title}
                      fill
                      className="object-cover rounded-sm"
                      priority={index === 0}
                    />
                  </div>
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
