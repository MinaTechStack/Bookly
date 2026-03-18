'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function DiscountSection() {
    const days = "27";
    const hours = "18";
    const minutes = "32";
    const seconds = "15";

    return (
        <section
      className="w-full min-h-200 bg-[#E8F3F6] bg-cover bg-center bg-no-repeat flex items-center py-20"
      style={{ backgroundImage: 'url("/images/discountbg.jpg")' }}
    >
            <div className="max-w-7xl mx-auto w-full px-4 grid grid-cols-1 md:grid-cols-2 items-center">
                
                <div className="flex justify-center items-center">
                    <Image src="/Images/book.png" width={636} height={474} alt="Books" />
                </div>

                <div className="flex flex-col space-y-8 md:pl-20 text-center md:text-left">
                    
                    <h2 className="text-[40px] md:text-[57.6px] font-semibold text-[#272727] tracking-[1.728px] mb-2 leading-[66.24px]">
                        30% Discount On <br /> All Items. Hurry <br /> Up !!!
                    </h2>

                    <div className="flex items-center justify-center md:justify-start mt-4 mb-4 gap-6">
                        
                        <div className="text-center">
                            <p className="text-[40px] md:text-[40px] font-normal text-[#212529] leading-none">{days}</p>
                            <p className="text-[15.75px] text-[#212529] uppercase mt-2">Days</p>
                        </div>

                        <span className="text-[#F86D72] text-2xl font-bold mb-6">:</span>

                        <div className="text-center">
                            <p className="text-[40px] md:text-[40px] font-normal text-[#212529] leading-none">{hours}</p>
                            <p className="text-[15.75px] text-[#212529] uppercase mt-2">Hrs</p>
                        </div>

                        <span className="text-[#F86D72] text-2xl font-bold mb-6">:</span>

                        <div className="text-center">
                            <p className="text-[40px] md:text-[40px] font-normal text-[#212529] leading-none">{minutes}</p>
                            <p className="text-[15.75px] text-[#212529] uppercase mt-2">Min</p>
                        </div>

                        <span className="text-[#F86D72] text-2xl font-bold mb-6">:</span>

                        <div className="text-center">
                            <p className="text-[40px] md:text-[40px] font-normal text-[#212529] leading-none">{seconds}</p>
                            <p className="text-[15.75px] text-[#212529] uppercase mt-2">Sec</p>
                        </div>
                    </div>

                    <div>
                        <Link href="/shop" className="inline-block bg-[#F86D72] text-white px-12 py-4 rounded-full text-[16px] font-bold uppercase hover:bg-[#272727] transition-all shadow-lg">
                            Shop Collection
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}