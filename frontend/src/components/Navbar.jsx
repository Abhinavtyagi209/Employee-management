import React from 'react'
import { Link } from 'react-router-dom'



const Navbar = () => {
    return (
        <nav className='hidden md:flex space-x-6 items-center '>
            <Link to="/signin" className='px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors font-medium'>Sign in</Link>
            <Link to="/signup" className='px-4 py-2 border border-indigo-600 text-indigo-600 rounded-md hover:bg-indigo-50 transition-colors font-medium'>Sign up</Link>
        </nav> 

            <Link
                to="/services"
                className="relative text-gray-700 hover:text-indigo-600 font-medium transition-colors duration-300 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-indigo-600 after:transition-all after:duration-300 hover:after:w-full"
            >
                Services
            </Link>

            <Link
                to="/learn"
                className="relative text-gray-700 hover:text-indigo-600 font-medium transition-colors duration-300 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-indigo-600 after:transition-all after:duration-300 hover:after:w-full"
            >
                Learn
            </Link>
        </nav>

    )
}

export default Navbar
