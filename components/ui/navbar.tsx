"use client";
import Link from "next/link";
import React from 'react'
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBagShopping } from "@fortawesome/free-solid-svg-icons";
const Navbar = () => {
    const [loggedIn, setLoggedIn] = React.useState(false);
  return (
    <nav className="bg-[#EE96494C] text-text-color w-full fixed top-0 left-0 z-50 pt-5 pb-4 grid grid-cols-[1fr_auto_1fr] items-center backdrop-blur-sm">
        <div className=" ml-6">
            <div className="flex items-center">
                <Image src="/logo.svg" alt="Logo" width={75} height={75}  className="w-auto h-[50px]"></Image>
                <h1 className="text-3xl font-header mb-[-5px] tracking-[0.15em] ml-2">Helios</h1>
            </div>
        </div>
        <div className="flex items-center space-x-4 ">
                    <Link href="/" className="text-lg font-header hover:text-text-color/70 hover:underline transition duration-300">Home</Link>
                    <Link href="/products" className="text-lg font-header hover:text-text-color/70 hover:underline transition duration-300">Products</Link>
                    <Link href="/#about" className="text-lg font-header hover:text-text-color/70 hover:underline transition duration-300">About</Link>
                    <Link href="/#contact" className="text-lg font-header hover:text-text-color/70 hover:underline transition duration-300">Contact</Link>
        </div>
        <div className="flex items-center space-x-4 mr-6 justify-self-end">
            <Link href="/shop" className="text-lg font-header hover:text-text-color/70 hover:underline transition duration-300"><FontAwesomeIcon icon={faBagShopping} size="2xl" />
            </Link>
            {loggedIn ? (
                <Link href="/profile" className="text-lg font-header hover:text-text-color/70 hover:underline transition duration-300">Profile</Link>
            ) : (
                <Link href="/login" className="text-lg font-header hover:text-text-color/70 hover:underline transition duration-300">Login / signup</Link>
            )}
        </div>
    </nav>
  )
}

export default Navbar
