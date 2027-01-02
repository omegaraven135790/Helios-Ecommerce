"use client";
import Link from "next/link";
import React from 'react'
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBagShopping, faCircleUser } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"; //import the auth client
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
const Navbar = () => {
    // interface Session {
    //         id: string;
    //         createdAt: Date;
    //         updatedAt: Date;
    //         email: string;
    //         emailVerified: boolean;
    //         name: string;
    //         image?: string | null | undefined;
    // }

    const {
        data: session, 
        isPending, //loading state
        error, //error object
        refetch //refetch the session
    } = authClient.useSession() 
    console.log("Session data:", session); // Log the session data for debugging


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
                    <Link href="/#about" className="text-lg font-header hover:text-text-color/70 hover:underline transition duration-300">About</Link>
                    <Link href="/#contact" className="text-lg font-header hover:text-text-color/70 hover:underline transition duration-300">Contact</Link>
                    <Link href="/#faq" className="text-lg font-header hover:text-text-color/70 hover:underline transition duration-300">FAQ</Link>
        </div>
        <div className="flex items-center space-x-4 mr-6 justify-self-end">
            <Link href="/shop" className="text-lg font-header hover:text-text-color/70 hover:underline transition duration-300"><FontAwesomeIcon icon={faBagShopping} size="2xl" />
            </Link>
            {session ? (
                <DropdownMenu>
                    <DropdownMenuTrigger render={<Button variant="ghost" className="text-lg font-header hover:text-text-color/70 hover:underline transition duration-300"><FontAwesomeIcon icon={faCircleUser} size="2xl" /></Button>}>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56">
                        <DropdownMenuGroup>
                            <DropdownMenuLabel>{session.user.email}</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                            <DropdownMenuItem>
                                <Link href="/profile" className="text-lg font-header hover:text-text-color/70 hover:underline transition duration-300">Profile</Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={handleSignOut} className="text-lg font-header hover:text-text-color/70 hover:underline transition duration-300">
                                sign out
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <Link href="/cart" className="text-lg font-header hover:text-text-color/70 hover:underline transition duration-300">cart</Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <Link href="/wishList" className="text-lg font-header hover:text-text-color/70 hover:underline transition duration-300">wishlist</Link>
                            </DropdownMenuItem>
                        </DropdownMenuGroup>
                        
                    </DropdownMenuContent>
                </DropdownMenu>
            ) : (
                <Link href="/login" className="text-lg font-header hover:text-text-color/70 hover:underline transition duration-300"><FontAwesomeIcon icon={faCircleUser} size="2xl" /></Link>
            )}
        </div>
    </nav>
  )
}

async function handleSignOut() {
    await authClient.signOut();

}

export default Navbar


