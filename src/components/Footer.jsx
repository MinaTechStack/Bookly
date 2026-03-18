'use client'
import React from 'react';
import Image from 'next/image';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaYoutube } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="w-full bg-white pt-31.5 pb-31.5 font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <Image src="/Images/main-logo.png" alt="Bookly Logo" width={140} height={45} />
            <p className="text-[#272727] tracking-[0.16px] pb-4 text-[18px]">
              Nisi, purus vitae, ultrices nunc. Sit ac sit suscipit hendrerit. Gravida massa volutpat aenean odio erat nullam fringilla.
            </p>
            <div className="flex items-center gap-5 text-[#999]">
              <FaFacebookF className="cursor-pointer hover:text-[#272727] transition-colors" />
              <FaInstagram className="cursor-pointer hover:text-[#272727] transition-colors" />
              <FaTwitter className="cursor-pointer hover:text-[#272727] transition-colors" />
              <FaLinkedinIn className="cursor-pointer hover:text-[#272727] transition-colors" />
              <FaYoutube className="cursor-pointer hover:text-[#272727] transition-colors" />
            </div>
          </div>

          <div className="lg:pl-10">
            <h4 className="text-[20.8px] text-[#272727] mb-6 tracking-wider">Quick Links</h4>
            <ul className="space-y-4 text-[#272727] mb-[16px] text-[13.71px]">
              <li className=" cursor-pointer">Home</li>
              <li className=" cursor-pointer">About</li>
              <li className=" cursor-pointer">Shop</li>
              <li className=" cursor-pointer">Blogs</li>
              <li className=" cursor-pointer">Contact</li>
            </ul>
          </div>

        
          <div>
            <h4 className="text-[20.8px] text-[#272727] mb-6 tracking-wider">Help & Info</h4>
            <ul className="space-y-4 text-[#272727] text-[13.71px]">
              <li className=" cursor-pointer">Track Your Order</li>
              <li className=" cursor-pointer">Returns Policies</li>
              <li className=" cursor-pointer">Shipping + Delivery</li>
              <li className=" cursor-pointer">Contact Us</li>
              <li className=" cursor-pointer">Faqs</li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-[20.8px] text-[#272727] mb-6 tracking-wider">Contact Us</h4>
            <p className="text-[#666] text-[15px] leading-relaxed">
              Do you have any queries or suggestions? <a href="mailto:yourinfo@gmail.com" className="text-[#272727] underline">yourinfo@gmail.com</a>
            </p>
            <p className="text-[#666] text-[15px]">
              If you need support? Just give us a call. <br />
              <a href="tel:+5511122233344" className="text-[#272727] underline">+55 111 222 333 44</a>
            </p>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col lg:flex-row items-center justify-between gap-6 text-[14px] text-[#666]">
          
          <div className="flex items-center gap-4">
             <span className="whitespace-nowrap">We ship with:</span>
             <Image src="/Images/dhl.png" alt="DHL" width={60} height={20} className="grayscale opacity-50" />
             <Image src="/Images/shippingcard.png" alt="UPS" width={40} height={20} className="grayscale opacity-50" />
          </div>

          <div className="flex items-center gap-4">
             <span className="whitespace-nowrap">Payment options:</span>
             <Image src="/Images/visa.jpg" alt="Visa" width={40} height={25} className="grayscale opacity-50" />
             <Image src="/Images/mastercard.jpg" alt="Mastercard" width={40} height={25} className="grayscale opacity-50" />
             <Image src="/Images/paypal.jpg" alt="Paypal" width={40} height={25} className="grayscale opacity-50" />
          </div>

          <p className="text-center lg:text-right">
            © Copyright 2024 Bookly. HTML Template by <span className="text-[#272727] font-medium">TemplatesJungle</span> Distributed by <span className="text-[#272727] font-medium">ThemeWagon</span>
          </p>
        </div>
      </div>
    </footer>
  );
}