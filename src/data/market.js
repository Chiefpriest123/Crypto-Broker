// src/data/market.js
// Fake market data for frontend prototyping.
// Import: import { marketData, createMarketCoin, randomizeMarketPrices } from '../data/market'

/**
 * marketData
 * - Array of coin objects used by Market.jsx / Dashboard.jsx
 * - Fields: id, name, symbol, price (number), change24h (percent), volume24h (number),
 *   marketCap (number), image (string url), history (array of recent prices for sparklines)
 */
export const marketData = [
  {
    id: 'btc',
    name: 'Bitcoin',
    symbol: 'BTC',
    price: 68000.23,
    change24h: 2.4,
    volume24h: 32400000000,
    marketCap: 1280000000000,
    image: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png?v=024',
    history: [67500, 67620, 67800, 67750, 67900, 68050, 68100, 68200, 68120, 68010, 67950, 68000]
  },
  {
    id: 'eth',
    name: 'Ethereum',
    symbol: 'ETH',
    price: 3250.55,
    change24h: -1.2,
    volume24h: 18100000000,
    marketCap: 380000000000,
    image: 'https://cryptologos.cc/logos/ethereum-eth-logo.png?v=024',
    history: [3275, 3260, 3255, 3240, 3235, 3245, 3250, 3265, 3258, 3252, 3248, 3250]
  },
  {
    id: 'sol',
    name: 'Solana',
    symbol: 'SOL',
    price: 155.88,
    change24h: 0.8,
    volume24h: 2600000000,
    marketCap: 60200000000,
    image: 'https://cryptologos.cc/logos/solana-sol-logo.png?v=024',
    history: [152, 153, 154, 155, 156, 157, 156.5, 156.8, 156.2, 155.9, 155.7, 155.88]
  },
  {
    id: 'bnb',
    name: 'BNB',
    symbol: 'BNB',
    price: 590.02,
    change24h: -0.5,
    volume24h: 1500000000,
    marketCap: 95000000000,
    image: 'https://cryptologos.cc/logos/bnb-bnb-logo.png?v=024',
    history: [588, 589, 590, 592, 591, 590.5, 590.8, 591.2, 590.6, 590.1, 590.0, 590.02]
  },
  {
    id: 'xrp',
    name: 'XRP',
    symbol: 'XRP',
    price: 1.02,
    change24h: 1.1,
    volume24h: 420000000,
    marketCap: 52000000000,
    image: 'https://cryptologos.cc/logos/xrp-xrp-logo.png?v=024',
    history: [0.99, 1.00, 1.01, 1.02, 1.03, 1.025, 1.02, 1.018, 1.019, 1.02, 1.01, 1.02]
  }
]

/**
 * createMarketCoin(payload)
 * - Helper to create a new coin object (useful if you want to add more fake coins)
 * - payload: { id, name, symbol, price, change24h, volume24h, marketCap, image }
 */
export const createMarketCoin = (payload) => {
  const {
    id,
    name,
    symbol,
    price = 0,
    change24h = 0,
    volume24h = 0,
    marketCap = 0,
    image = ''
  } = payload

  // seed history with small variations around price
  const history = Array.from({ length: 12 }, (_, i) =>
    Number((price + (Math.random() - 0.5) * (price * 0.01)).toFixed(2))
  )

  return { id, name, symbol, price, change24h, volume24h, marketCap, image, history }
}

/**
 * randomizeMarketPrices(data, volatility = 2)
 * - Returns a new array with randomized prices and updated change24h and history.
 * - volatility: approximate percent max movement per update (default 2%)
 *
 * Example:
 *   setCoins(prev => randomizeMarketPrices(prev, 1.5))
 */
export const randomizeMarketPrices = (data, volatility = 2) => {
  return data.map((coin) => {
    const pctChange = (Math.random() - 0.5) * volatility // e.g. -1% .. +1%
    const newPrice = Number((coin.price + (coin.price * pctChange) / 100).toFixed(2))
    const newHistory = [...(coin.history || []), newPrice].slice(-15) // keep last 15
    return {
      ...coin,
      price: newPrice,
      change24h: Number(pctChange.toFixed(2)),
      history: newHistory
    }
  })
}