"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function Header() {
    const pathname = usePathname();
      
    useEffect(() => {
        console.log(pathname)
    }, [pathname]);
    
    return (
    <header className="flex justify-between px-10 h-[85px] overflow-hidden shadow-lg">
        <div className="items-center justify-center flex">
            <img
                className="cursor-pointer hover:scale-105 transition object-contain"
                src="/images/logos/horizontal-black-logo.webp"
                alt="Logo"
                width={200}
                height={200}
            />
        </div>
        <nav className="flex gap-20 items-center text-2xl">
            <Link
                href="/"
                className={`
                    hover:scale-105 transition
                    ${pathname === "/" ? "text-black font-bold scale-110" : "text-gray-500 hover:text-black"}
                `}
            >Home</Link>

            <Link
                href="/catalog"
                className={`hover:scale-105 transition
                ${pathname === "/catalog" ? "text-black font-bold scale-110" : "text-gray-500 hover:text-black"}
                `}
            >Catalog</Link>

            <Link
                href="/about-us"
                className={`hover:scale-105 transition ${pathname === "/about-us" ? "text-black font-bold scale-110" : "text-gray-500 hover:text-black"}`}
            >About us</Link>
            
            <Link
                href="/contact"
                className={`hover:scale-105 transition ${pathname === "/contact" ? "text-black font-bold scale-110" : "text-gray-500 hover:text-black"}`}
            >Contact</Link>
        </nav>
        <div className="flex gap-2 items-center">
            <Link href={'https://www.instagram.com/jomer.mx/'} className="cursor-pointer hover:scale-110 transition">
                <img src="/images/icons/instagram-icon.svg" alt="Instagram" width={45} height={45}/>
            </Link>

            <Link href={"https://www.facebook.com/Jomeroficial/"} className="cursor-pointer hover:scale-110 transition">
                <img src="/images/icons/facebook-icon.svg" alt="Facebook" width={45} height={45}/>
            </Link>

            <Link href={"/favorites"} className="cursor-pointer hover:scale-110 transition">
                <img src="/images/icons/heart-empty.svg" alt="Favorites" width={45} height={45}/>
            </Link>
        </div>
    </header>
  )
}