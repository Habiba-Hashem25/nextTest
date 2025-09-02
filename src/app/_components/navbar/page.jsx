"use client"
import React from 'react'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
export default function Navbar() {
    let path = usePathname();
    // console.log(path);

    return <>
        <nav className="bg-blue-800 text-white">
            <ul className="flex gap-4 p-4">
                <li><Link className={path === "/" ? "active" : " "} href="/">Home</Link></li>
                <li><Link className={path === "/about" ? "active" : " "} href="/about">About</Link></li>
                <li><Link className={path === "/contact" ? "active" : " "} href="/contact">Contact</Link></li>
                <li><Link className={path === "/gallery" ? "active" : " "} href="/gallery">Gallery</Link></li>
            </ul>
        </nav>
    </>

}
