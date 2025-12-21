import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const {navigate,user,setUser}=useContext(AppContext);
    const[isMenuOpen,setIsMenuOpen]=useState(false)
  return (
    <nav className='bg-cyan-50 shadow-md sticky top-0 z-50 py-3'>
        <div  className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            <div className=' flex  items-center justify-between h-16'>
                {/* left logo */}
            <div className='flex items-center '>
                <Link to="/" className='text-2xl font-bold text-blue-600'>
                
                <img src='./logo.png' alt="logo" className='w-32'/>
                </Link>
            </div>
            {/* menu items (desktop) */}
            <div></div>
            {/* Right-Cart &login/profile */}
            <div></div>
            </div>
            
        </div>
    </nav>
  );
}

export default Navbar;
