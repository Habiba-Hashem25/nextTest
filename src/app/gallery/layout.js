import Link from 'next/link'
import React from 'react'

export default function galleryLayout({children}) {
  return (
      <>
          <div>
            <Link href="/gallery">Gallery</Link>
            <Link href="/gallery/mobile">Mobile</Link>
            <Link href="/gallery/web">Web</Link>
          </div>
      {children}
    </>
  )
}

