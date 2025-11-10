// src/data/transaction.js
// Fake transaction history for the frontend (no backend)
// Import with: import { transactions, createTransaction } from '../data/transaction'

export const transactions = [
  {
    id: 1696868580001, // example numeric id (can be timestamp)
    coin: "Bitcoin",
    symbol: "BTC",
    type: "Buy",
    amount: 0.05,
    price: 67000,
    date: "2025-10-09 14:23",
    status: "Successful"
  },
  {
    id: 1696864200002,
    coin: "Ethereum",
    symbol: "ETH",
    type: "Sell",
    amount: 1.2,
    price: 3550,
    date: "2025-10-09 12:10",
    status: "Pending"
  },
  {
    id: 1696778400003,
    coin: "Solana",
    symbol: "SOL",
    type: "Buy",
    amount: 10,
    price: 150,
    date: "2025-10-08 09:45",
    status: "Successful"
  },
  {
    id: 1696692000004,
    coin: "BNB",
    symbol: "BNB",
    type: "Buy",
    amount: 2,
    price: 590,
    date: "2025-10-07 18:12",
    status: "Successful"
  },
  {
    id: 1696605600005,
    coin: "XRP",
    symbol: "XRP",
    type: "Sell",
    amount: 500,
    price: 1.02,
    date: "2025-10-06 11:02",
    status: "Failed"
  }
]

/**
 * createTransaction(payload)
 * - Use this to create a new transaction object before adding to your state.
 * - Example: setTransactions(prev => [...prev, createTransaction({...})])
 *
 * payload: { coin, symbol, type, amount, price, status? }
 */
export const createTransaction = ({ coin, symbol, type, amount, price, status = 'Successful' }) => {
  return {
    id: Date.now(),
    coin,
    symbol,
    type,
    amount,
    price,
    date: new Date().toLocaleString(), // human readable
    status
  }
}