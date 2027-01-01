
"use client"

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Footer() {
  
    const [year, setYear] = useState(0)

    

    useEffect(() => {
        const year = new Date().getFullYear()
        setYear(year)
    }, [])
  
    return (
        <footer className='bg-black text-white grid grid-cols-1 gap-10 py-10 md:grid-cols-3 md:p-0 md:h-36 object-bottom'>
            <div className='flex items-center justify-center'>
                <img 
                    src="/images/logos/complete-black-logo.webp" 
                    alt="Logo menu"
                    className='h-20 object-contain invert'
                />
            </div>
            <div className='flex flex-col justify-center items-center gap-5 text-center'>
                <Link href={'/'}>Frequently Asked Questions</Link>
                <Link href={'/'}>Terms and Conditions</Link>
            </div>
            <div className='flex flex-col justify-center items-center gap-5'>
                <p className='text-sm'>Developed by: <span className='text-blue-400 font-black'>Edson Arriaga</span>{' '}{year}</p>
            </div>
        </footer>
    )
}