import React from 'react'
import { Link } from 'react-router-dom'
import { Layers } from 'lucide-react'

const Logo = () => {
    return (
        <div className="flex flex-col">
            
    <Link 
        to="/" 
        className="flex items-center gap-2 hover:opacity-80 transition"
    >
        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-500 text-white shrink-0">
            <Layers size={18} />
        </span>

        <span className="text-2xl font-bold tracking-tight leading-none bg-gradient-to-r from-indigo-600 via-violet-500 to-purple-500 bg-clip-text text-transparent">
            StackCartDesk
        </span>
    </Link>

    <div className="ml-10 mt-1 text-xs font-semibold text-gray-600 tracking-widest uppercase">
        Assign • Track • Deliver
    </div>

</div>
    )
}

export default Logo