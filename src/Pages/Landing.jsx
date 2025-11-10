import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Landing = () => {
  return (
    <div className='min-h-screen flex flex-col items-center justify-center text-center px- bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800'>
        <motion.h1
        initial={{y: -20, opacity: 0}}
        animate={{y: 0, opacity: 1}}
        className='text-4xl md:text-6xl font-bold mb-6'>
            Welcome to <span className='text-blue-500'>CyrptoBroker</span>

        </motion.h1>

        <motion.p
        initial={{ opacity: 0}}
        animate={{ opacity: 1}}
        transition={{ delay: 0.3 }}
        className='max-w-xl text-gray-600 daddrk:text-gray-300 mb-8'>
            Trade your favorite cyrptocurrencies easily, safely, and professionally - all in one place.

        </motion.p>

        <Link to='/dashboard' className='px-6 py-3 rounded-2xl bg-blue-600 text-white font-medium hover:bg-blue-700' > Get started</Link>

    </div>
  )
}

export default Landing