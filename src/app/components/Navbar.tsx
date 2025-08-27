import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className='flex gap-4 justify-center p-4 bg-slate-300 dark:bg-slate-800 text-black dark:text-white font-bold'>
      <Link href="/">Home page</Link>
        <Link href="/about">About page</Link>
        <Link href="/contact-us">Contact page</Link>
    </div>
  )
}

export default Navbar
