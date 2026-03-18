'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { CiSearch, CiHeart, CiShoppingCart } from "react-icons/ci";
import { FaBars, FaTimes } from "react-icons/fa";

import useStore from '@/store/useStore'; 

export default function Header() {
    const [open, setOpen] = useState(false);

    const cart = useStore((state) => state.cart);
    const wishlist = useStore((state) => state.wishlist);

    return (
        <header className="w-full bg-white shadow-sm sticky top-0 z-[100]">
            
            <div className="hidden md:block bg-gray-50 border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between text-sm text-gray-600">
                    <p>Need help? Call: 1122334455</p>
                    <p>Summer Sale: 60% OFF!</p>
                    <p>Free Returns & Delivery</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-5 flex items-center justify-between">
                
                <Link href="/">
                    <Image src="/Images/main-logo.png" alt="Logo" width={140} height={40} />
                </Link>

                <nav className="hidden md:flex gap-8 font-bold uppercase text-[13px] tracking-widest text-gray-800">
                    <Link href="/" className="text-[#F86D72]">Home</Link>
                    <Link href="/about" className="hover:text-[#F86D72]">About</Link>
                    <Link href="/shop" className="hover:text-[#F86D72]">Shop</Link>
                    <Link href="/blogs" className="hover:text-[#F86D72]">Blogs</Link>
                    <Link href="/contact" className="hover:text-[#F86D72]">Contact</Link>
                </nav>

                <div className="flex items-center gap-5 text-gray-800">
                    <CiSearch size={26} className="cursor-pointer hidden sm:block" />
                    
                    <Link href="/wishlist" className="relative cursor-pointer">
                        <CiHeart size={26} />
                        <span className="absolute -top-1 -right-1 bg-[#F86D72] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                            {wishlist.length}
                        </span>
                    </Link>

                    <Link href="/cart" className="flex items-center gap-1 cursor-pointer">
                        <CiShoppingCart size={26} />
                        <span className="text-sm font-bold">({cart.length < 10 ? `0${cart.length}` : cart.length})</span>
                    </Link>

                    <button onClick={() => setOpen(!open)} className="md:hidden text-2xl">
                        {open ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>

            {open && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0">
                    <ul className="flex flex-col p-5 space-y-4 font-bold uppercase text-sm">
                        <li><Link href="/" onClick={() => setOpen(false)}>Home</Link></li>
                        <li><Link href="/about" onClick={() => setOpen(false)}>About</Link></li>
                        <li><Link href="/shop" onClick={() => setOpen(false)}>Shop</Link></li>
                        <li><Link href="/contact" onClick={() => setOpen(false)}>Contact</Link></li>
                    </ul>
                </div>
            )}
        </header>
    )
}