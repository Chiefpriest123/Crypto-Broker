import React from 'react'
import { Link, Links } from 'react-router-dom'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'


const MobileMenu = ({ setOpen, theme, setTheme }) => {
    return (
        <motion.div

            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className='fixed inset-0 bg-white dark:bg-slate-100 z-50 p-6 flex flex-col gap-6'>
            <button onClick={() => setOpen(false)} className='text-right text-2xl'>
                <X />

            </button>

            <Link to='/dashboard' onClick={() => setOpen(false)}>Dashboard</Link>
            <Link to='/market' onClick={() => setOpen(false)}>Market</Link>
            <Link to='/transactions' onClick={() => setOpen(false)}>Transactions</Link>
            <Link to='/settings' onClick={() => setOpen(false)}>Settings</Link>

            <button onClick={() => {setTheme(theme === 'dark' ? 'light' : 'dark'); setOpen(false); }} className='px-4 py-2 rounded-xl border mt-auto'>
                Toggle {theme === 'dark' ? 'Light' : 'Dark'} Mode
            </button>

        </motion.div>
    )
}

export default MobileMenu