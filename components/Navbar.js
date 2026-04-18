import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className='h-16 bg-purple-700 flex justify-between px-10 items-center text-white'>
        <div className='logo font-bold text-lg'>
            <Link href="/">BitLinks</Link>
        </div>
        <ul className='flex justify-center gap-4 items-center'>
            <Link href="/"><li>Home</li></Link>
            <Link href="/about"><li>About</li></Link>
            <Link href="/shorten"><li>Shortener</li></Link>
            <Link href="/contact"><li>Contact</li></Link>
            <li className='flex items-center justify-center gap-2'>
                <Link href="/shorten"><button className='bg-purple-500 py-2 px-5 rounded-lg font-bold'>Try Now</button></Link>
                <Link href=""><button className='bg-purple-500 py-2 px-5 rounded-lg font-bold'>Github</button></Link>
            </li>
        </ul>
      
    </nav>
  )
}

export default Navbar
