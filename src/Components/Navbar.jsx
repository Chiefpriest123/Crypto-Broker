import React, { use, useState } from 'react'
import { Link } from 'react-router-dom'
import MobileMenu from './MobileMenu';
import { Menu } from 'lucide-react';


const Navbar = ({theme, setTheme }) => {
    const [open, setOpen] = useState(false);
  return (
      <nav className='w-full flex items-center justify-between px-6 py-4 border-b backdrop-blur-sm b-white50dark:bg-slate-900/50 border-slate-200 dark:border-slate-800'>
        <div className='flex items-center gap-3'>
            <div className='bg-gradient-to-br from-sky-500 to-green-400 text-white font-bold p-2 rounded-2xl'>
                CB
            </div>

            <div className='text-lg font-semibold'>
                CyrptoBroker
            </div>

            <div className='hidden md:flex items-center gap-4'>
                <Link to='/dashboard'>Dashboard</Link>
                <Link to='/market'>Market</Link>
                <Link to='/transactions'>Transactions</Link>
                <Link to='/settings'>Settings</Link>
            </div>

            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className='px-3 py-1 rounded-xl border'>
                {theme  === 'dark' ? 'Light' : 'Dark'} 

            </button>

            <button>
                <Link to='/login' className='ml-2 px-3 py-2 rounded-2xl bg-slate-900 text-white dark:bg-white dark:tet-slate-900' >
                    Sign In
                </Link>
            </button>


        </div>

        <button className='md:hidden' onClick={() => setOpen(true)}>
            <Menu size={20} />
        </button>

        {open && <MobileMenu setOpen={setOpen} theme={theme} setTheme={setTheme} />}
      
    </nav>
  )
}

export default Navbar