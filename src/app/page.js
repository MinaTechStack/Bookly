'use client'
import React from 'react'

import Slider from '@/components/Slider';
import { CiShoppingCart } from "react-icons/ci";
import { BsAward, BsShieldPlus } from "react-icons/bs";
import { GoTag } from "react-icons/go";
import TopSelling from '@/components/TopSelling';
import Discount from '@/components/Discount';
import Featured from '@/components/Featured';
import Categories from '@/components/Categories';
import Reviews from '@/components/Reviews';
import Latest from '@/components/Latest';
import Instagram from '@/components/Instagram';

export default function HeroSlider() {
  const data = [
    {
      id: 1, topic: 'Free delivery', para: 'Consectetur adipi elit lorem ipsum dolor sit amet.', icon: <CiShoppingCart size={30} />
    },
    {
      id: 2, topic: 'Quality guarantee', para: 'Dolor sit amet orem ipsu mcons ectetur adipi elit.', icon: <BsAward size={30} />
    },
    {
      id: 3, topic: 'Daily offers', para: 'Amet consectetur adipi elit loreme ipsum dolor sit.', icon: <GoTag size={30} />
    },
    {
      id: 4, topic: '100% secure payment', para: 'Rem Lopsum dolor sit amet, consectetur adipi elit.', icon: <BsShieldPlus size={30} />
    }
  ]


  return (
    <div className='w-full'>
      <Slider />
      <section className='max-w-7xl mx-auto pt-31.5'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
          {
            data.map((item, i) => (
              <div key={i} className='flex gap-5'>
                <div className='flex text-start justify-start text-[#F86D72] '>
                  {item.icon}
                </div>
                <div>
                  <h4 className='text-[#212529] text-[22.4px] mb-1'>
                    {item.topic}
                  </h4>
                  <p className='mb-4 text-[#272727] text-[18px]'>
                    {item.para}
                  </p>
                </div>
              </div>
            ))
          }

          <div>

          </div>
          <div>

          </div>
          <div>

          </div>

        </div>

      </section>
      <TopSelling />
      <Discount />
      <Featured />
      <Categories />
      <Reviews />
      <Latest />
      <Instagram/>

    </div>
  )
}