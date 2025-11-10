import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Dashboard = () => {
  const [coins, setCoins] = useState([
    { id: 1, name: 'Bitcoin', symbol: 'BTC', price: 68000.23, holdings: 0.5, change: 2.5, history: [68000, 68100, 67900, 68250] },
    { id: 2, name: 'Ethereum', symbol: 'ETH', price: 3250.55, holdings: 3, change: -1.2, history: [3250, 3245, 3238, 3260] },
    { id: 3, name: 'Solana', symbol: 'SOL', price: 155.88, holdings: 20, change: 0.8, history: [155, 156, 154, 156.2] },
    { id: 4, name: 'BNB', symbol: 'BNB', price: 590.02, holdings: 5, change: -0.5, history: [590, 592, 589, 591] },
  ])

  const [portfolioValue, setPortfolioValue] = useState(0)
  const [selectedCoin, setSelectedCoin] = useState(null)
  const [notification, setNotification] = useState(null)

  // 🔄 Simulate live price + change updates
  const updatePrices = () => {
    setCoins(prev =>
      prev.map(coin => {
        const change = (Math.random() - 0.5) * 3
        const newPrice = Math.max(0, coin.price + (coin.price * change) / 100)
        const newHistory = [...coin.history.slice(-14), newPrice]
        return { ...coin, price: newPrice, change, history: newHistory }
      })
    )
  }

  // 💰 Calculate portfolio value
  useEffect(() => {
    const total = coins.reduce((sum, c) => sum + c.price * c.holdings, 0)
    setPortfolioValue(total)
  }, [coins])

  useEffect(() => {
    const interval = setInterval(updatePrices, 2500)
    return () => clearInterval(interval)
  }, [])

  // 🎨 Generate sparkline path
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

  // 💳 Fake transaction function
  const handleTransaction = (type) => {
    setNotification(`${type} of ${selectedCoin.symbol} successful!`)
    setSelectedCoin(null)
    setTimeout(() => setNotification(null), 3000)
  }

  return (
    <div className="p-6 min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 ">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold mb-6"
      >
        Dashboard
      </motion.h1>

      {/* Portfolio Overview */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow mb-10 flex flex-col md:flex-row justify-between md:items-center"
      >
        <div>
          <h2 className="text-xl font-semibold mb-2">Total Portfolio Value</h2>
          <motion.p
            key={portfolioValue.toFixed(2)}
            initial={{ opacity: 0.5, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-4xl font-bold text-emerald-500"
          >
            ${portfolioValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </motion.p>
          <p className="text-gray-500 text-sm mt-1">Live simulated updates</p>
        </div>
      </motion.div>

      {/* Coins Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse rounded-lg overflow-hidden shadow text-sm md:text-base">
          <thead>
            <tr className="bg-slate-200 dark:bg-slate-700 text-left">
              <th className="p-3">Asset</th>
              <th className="p-3">Holdings</th>
              <th className="p-3">Price</th>
              <th className="p-3">24h</th>
              <th className="p-3">Chart</th>
              <th className="p-3">Value</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {coins.map((coin, i) => (
              <motion.tr
                key={coin.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="border-b dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <td className="p-3 flex items-center gap-3 font-semibold">
                  <img
                    src={`https://cryptoicons.org/api/icon/${coin.symbol.toLowerCase()}/32`}
                    alt={coin.symbol}
                    className="w-6 h-6 rounded-full"
                    onError={(e) => (e.target.style.display = 'none')}
                  />
                  {coin.name} <span className="text-gray-500">({coin.symbol})</span>
                </td>
                <td className="p-3">{coin.holdings}</td>
                <td className="p-3">${coin.price.toFixed(2)}</td>

                <td className="p-3">
                  <span
                    className={`font-semibold ${coin.change >= 0 ? 'text-green-500' : 'text-red-500'}`}
                  >
                    {coin.change.toFixed(2)}%
                  </span>
                </td>

                {/* Mini Chart */}
                <td className="p-3">
                  <motion.svg width="100" height="40" viewBox="0 0 100 40">
                    <motion.path
                      key={coin.history.join(',')}
                      d={generatePath(coin.history)}
                      fill="none"
                      stroke={coin.change >= 0 ? '#22c55e' : '#ef4444'}
                      strokeWidth="2"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1 }}
                    />
                  </motion.svg>
                </td>

                <td className="p-3 font-semibold text-emerald-500">
                  ${(coin.price * coin.holdings).toFixed(2)}
                </td>

                <td className="p-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedCoin(coin)}
                    className="px-4 py-1 bg-emerald-500 text-white rounded-full shadow hover:bg-emerald-600 transition"
                  >
                    Trade
                  </motion.button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Trade Modal */}
      <AnimatePresence>
        {selectedCoin && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl w-80 text-center"
            >
              <h3 className="text-xl font-bold mb-2">Trade {selectedCoin.symbol}</h3>
              <p className="text-gray-500 mb-4">Price: ${selectedCoin.price.toFixed(2)}</p>
              <div className="flex justify-center gap-4">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleTransaction('Buy')}
                  className="bg-emerald-500 text-white px-4 py-2 rounded-full"
                >
                  Buy
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleTransaction('Sell')}
                  className="bg-red-500 text-white px-4 py-2 rounded-full"
                >
                  Sell
                </motion.button>
              </div>
              <button
                onClick={() => setSelectedCoin(null)}
                className="text-sm text-gray-400 mt-4 hover:text-gray-600"
              >
                Cancel
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            key={notification}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="fixed bottom-6 right-6 bg-emerald-500 text-white px-6 py-3 rounded-full shadow-lg text-sm font-medium"
          >
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Dashboard