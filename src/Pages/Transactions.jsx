import React from 'react'
import { motion } from 'framer-motion'

const Transactions = ({transactions}) => {

  // const data = [
  //   { id: 1, type: 'Buy', coin: 'BTC', amount: 0.015, price: 1020.4, date: '2024-01-15' },
  //   { id: 1, type: 'Sell', coin: 'ETH', amount: 0.25, price: 800.2, date: '2024-01-10' },
  //   { id: 1, type: 'Buy', coin: 'Sol', amount: 0.015, price: 1020.4, date: '2024-01-1' },
  // ]
  return (
    <div className='p-6 min-h-sacreen bg-slate-50 dar:bg-slate-900 text-slate-900 dark:text-slate100'>
        <motion.h1
        initial={{opacity: 0,  y: -10}}
        animate={{opacity: 1, y: 0}}
        className='text-3xl font-bold mb-6'>
          Transaction History
        </motion.h1>

        <div className='overflow-x-auto'>
          <table className='min-w-full bg-white dark:bg-slate-800 rounded-2xl shadow'>
            <thead>
              <tr className='text-left border-b border-gray-300 dark:border-slate-700'>
                <th className='p-4 border'>Symbol</th>
                <th className='p-4'>Coin</th>
                <th className='p-4'>type</th>
                <th className='p-4'>Amount($)</th>
                <th className='p-4'>Price($)</th>
                <th className='p-4'>Status</th>
                <th className='p-4'>Date</th>
              </tr>
            </thead>
            <tbody>

                {transactions.map((tx,) => (
                  <motion.tr
                  key={tx.id}
                  whileHover={{ scale: 1.02}}
                  className='text-left border border-gray-200 dark:border-slate-700'>
                        <td className='p-4 font-semibold'>
                         ({tx.symbol})
                        </td>
                        <td className='border p-4'>
                          {tx.coin}
                        </td>
                        <td className='border p-4'>
                          {tx.type}
                        </td>
                        <td className='border p-4 '>
                          {tx.amount}
                        </td>
                        <td className='border  p-4 '>
                        ${tx.price}
                        </td>
                        <td className={`border p-4 font-bold ${tx.status === "Successful" ? "text-green-400" : tx.status === "Pending" ? "text-yellow-400" : "text-red-400"}`}>
                          {tx.status}
                        </td>
                        <td className='border text-gray-500 text-sm'>
                          {tx.date}
                        </td>

              
                      
                  </motion.tr>
                ))}

            </tbody>
          </table>
        </div>
    </div>
  )
}

export default Transactions