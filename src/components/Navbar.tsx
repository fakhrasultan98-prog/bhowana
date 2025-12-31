import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div>
     <Link href="/">home</Link>
     <Link href="/about">about us</Link> 
     <Link href="/contact">contact us</Link>
     <Link href="/vlog"> vlog </Link>
    </div>
  )
}

export default Navbar
