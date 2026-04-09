import React, { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom';
import navLinks from './../constants/data';
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi';

function Navbar() {
    const location = useLocation();
    const [open, setOpen] = useState(false);
    return (
        <nav className='fixed w-full bg-green-500 text-white md:p-4 p-1.5 z-50'>
            <div className='flex items-center justify-between'>
                <NavLink to="/" className="flex flex-col md:flex-row items-center gap-2">
                    <img src="/logo.png" alt="Logo" className='h-10 w-10' />
                    <h1>Greenland Nepal</h1>
                </NavLink>

                <button onClick={() => setOpen(!open)} className='md:hidden text-2xl font-bold bg-blue-500 text-white px-2 py-2 rounded-md mr-3 hover:scale-105 transition-all duration-500 ease-in-out'>
                    {open ? <HiOutlineX /> : <HiOutlineMenu />}
                </button>

                <ul className='md:flex space-x-5 font-bold relative right-20 hidden'>
                    {
                        navLinks.map((link, index) => (
                            <li key={index}>
                                <Link to={link.path}>{link.name}</Link>
                            </li>

                        ))
                    }

                    {
                        location.pathname === "/login" ? (
                            <Link to="/signup" className='bg-blue-500 text-white px-4 py-1 rounded-md'>Sign Up</Link>

                        ) : (
                            <Link to="/login" className='bg-blue-500 text-white px-4 py-1 rounded-md'>Login</Link>

                        )
                    }
                </ul>

                {
                    open && (
                        <ul className='md:hidden flex flex-col space-y-5 font-bold text-xl absolute top-21 right-1 bg-green-500 p-4 shadow-lg w-full' onClick={()=>setOpen(false)}>
                            {
                                navLinks.map((link, index) => (
                                    <li key={index}>
                                        <Link to={link.path}>{link.name}</Link>
                                    </li>

                                ))
                            }

                            {
                                location.pathname === "/login" ? (
                                    <Link to="/signup" className='bg-green-500 text-center text-white px-4 py-2 rounded-md'>Sign Up</Link>

                                ) : (
                                    <Link to="/login" className='bg-green-500 text-center text-white px-4 py-2 rounded-md'>Login</Link>

                                )
                            }
                        </ul>

                    )
                }
            </div>
        </nav>
    )
}

export default Navbar