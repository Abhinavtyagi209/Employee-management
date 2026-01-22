import React from 'react'
import Logo from './Logo'
import Navbar from './Navbar'

const Header = () => {
  return (
    <header className='w-full bg-white shadow-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between'>
        <Logo/>
        <Navbar/>
    </header>
  )
}

export default Header
