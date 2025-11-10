import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Login from './Pages/Login';
import Landing from './Pages/Landing';
import Dashboard from './Pages/Dashboard';
import Market from './Pages/Market';
import Transactions from './Pages/Transactions';
import Settings from './Pages/Settings';
import Navbar from './Components/Navbar';
import {transactions as initialTransactions, createTransaction }from './data/transactions.js'


const AnimatedRoutes = () => {
  const location = useLocation();
  const [transactions, setTransactions] = useState(initialTransactions);
  const handleAddTransaction = (coin, symbol, type, amount, price, status) => {
  const newTx = createTransaction({
    coin,
    symbol,
    type,
    amount,
    price,
    status,
  })
  setTransactions((prev) => [...prev, newTx]);
};

  return (
    <AnimatePresence mode="wait"
    initial={true}>
      <Routes location={location} key={location.pathname}>
        <Route path='/' element={<Landing />} />
        <Route path='/login' element={<Login />} />
        <Route path='/dashboard' element={<Dashboard handleAddTransaction={handleAddTransaction}/>} />
        <Route path='/market' element={<Market handleAddTransaction={handleAddTransaction} />} />
        <Route path='/transactions' element={<Transactions transactions={transactions} />} />
        <Route path='/settings' element={<Settings />} />


      </Routes>

    </AnimatePresence>
  )
}


const App = () => {
  const [theme, setTheme] = useState(() => {
    const stored = localStorage.getItem('theme')
    return stored ? JSON.parse(stored) : 'light'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', JSON.stringify(theme))
  }, [theme])
  return (
    <Router>
    <div className='min-h-screen bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 transition-colors'>
      <Navbar theme={theme} setTheme={setTheme} />
      <main className='py-8'>
        <AnimatedRoutes />
      </main>
      <footer className='py-6 text-center tex-sm text-slate-600 dark:text-slate-300'>
        @ {new Date().getFullYear()} CryptoBroker - Frontend Prototype

      </footer>
    </div>

    </Router>
  )
}

export default App