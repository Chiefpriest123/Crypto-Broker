import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { marketData } from '../data/market.js'

const Market = ({ handleAddTransaction }) => {
  const handleBuy = (coin) => {
    handleAddTransaction(coin.name, coin.symbol, "Buy", 1, coin.price);
    alert(`✅ Bought 1 ${coin.name} Successfully!`);
    // const newTransaction = {
    //     id: Date.now(),
    //     coin:coin.name,
    //     type: 'Buy',
    //     amount:1,
    //     price: coin.price,
    //     date: new Date().toLocaleString(),
    //     status: 'Successful'
    // };
    addTransaction((prev) => [...prev, newTransaction]);
    alert(`Transaction Succesful: Bought ${coin.name}`);
  };

  const handleSell = (coin) => {
    handleAddTransaction(coin.name, coin.symbol, "Sell", 1, coin.price);
    alert(`💸 Sold 1 ${coin.name} Successfully!`)
  }

  // const [coins, setCoins] = useState([
  //   { id: 1, name: 'Bitcoin', symbol: 'BTC', price: 68000.23, history: [68000] },
  //   { id: 2, name: 'Ethereum', symbol: 'ETH', price: 3250.55, history: [3250] },
  //   { id: 3, name: 'Solana', symbol: 'SOL', price: 155.88, history: [155] },
  //   { id: 4, name: 'BNB', symbol: 'BNB', price: 590.02, history: [590] }
  // ])

  // Function to simulate live price updates and chart data
  const updatePrices = () => {
    setCoins(prev =>
      prev.map(coin => {
        const change = (Math.random() - 0.5) * 2 // up/down price movement
        const newPrice = Math.max(0, coin.price + change)
        const newHistory = [...coin.history.slice(-15), newPrice] // keep last 15 data points
        return { ...coin, price: newPrice, history: newHistory }
      })
    )
  }

  // Update every 2.5 seconds
  useEffect(() => {
    const interval = setInterval(updatePrices, 2500)
    return () => clearInterval(interval)
  }, [])

  // Function to generate SVG path for the chart
  const generatePath = (data) => {
    const max = Math.max(...data)
    const min = Math.min(...data)
    const range = max - min || 1
    const width = 100
    const height = 40
    return data
      .map((point, i) => {
        const x = (i / (data.length - 1)) * width
        const y = height - ((point - min) / range) * height
        return `${i === 0 ? 'M' : 'L'}${x},${y}`
      })
      .join(' ')
  }

  return (
    <div className="p-6 min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold mb-6"
      >
        Market Overview
      </motion.h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {marketData.map((coin, i) => {
          const isUp = coin.history[coin.history.length - 1] >= coin.history[0]
          return (
        <motion.div
          key={coin.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="p-4 rounded-2xl bg-white dark:bg-slate-800 shadow flex flex-col gap-3"
        >
          <img src={coin.image} alt={coin.name} className='bg-gray-800 p-4 rounded-lg shadow-lg text-center' />
          <h2 className='text-xl font-semibold'>{coin.name}</h2>
          <p className='text-gray-400'>{coin.symbol}</p>
          <p className='text-lg font-bold mt-2'>{coin.price}</p>

          {/* Mini chart */}
          <motion.svg
            width="100%"
            height="40"
            viewBox="0 0 100 40"
            className="overflow-visible"
          >
            <motion.path
              d={generatePath(coin.history)}
              fill="none"
              stroke={isUp ? '#22c55e' : '#ef4444'}
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
            />
          </motion.svg>
          <div className='flex justify-center gap-2 mt-3'>
            <button onClick={() => handleBuy(coin)}
              className='bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded'>
              Buy
            </button>
            <button onClick={() => handleSell(coin)}
              className='bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded'>
              Sell
            </button>
          </div>


        </motion.div>
        )
})}
      </div>
    </div>
  )
}

export default Market