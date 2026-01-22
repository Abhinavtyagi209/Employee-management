import React from 'react'
import { Link } from 'react-router-dom'

const Logo = () => {
    return (
        <div className="text-2xl font-semibold text-gray-800">
           <Link to='/'>Stack<span className="text-indigo-600">Cart</span>-EP</Link>
        </div>
    )
}

export default Logo
