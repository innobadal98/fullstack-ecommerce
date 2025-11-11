import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function Header() {
  const cartCount = useSelector(s => s.cart.items.reduce((sum, it) => sum + it.quantity, 0))
  return (
    <header className="flex items-center justify-between px-5 py-3 border-b border-gray-200">
      <div className="flex items-center gap-3">
        <Link to='/'>
          <img
            src='https://tse4.mm.bing.net/th/id/OIP.17Z49hdASIEoD7ez2FX_QQHaHa?pid=Api&P=0&h=220'
            alt='logo'
            className="w-10"
          />
        </Link>
        <h3 className="m-0 text-lg font-semibold">E-Commerce</h3>
      </div>

      <div className="flex items-center gap-4 text-xl">
        <Link to='/notifications' className="hover:text-blue-600 transition-colors">🔔</Link>
        <Link to='/cart' className="relative hover:text-blue-600 transition-colors">
          🛒
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-2.5 bg-red-500 text-white rounded-full px-1.5 py-0.5 text-xs">
              {cartCount}
            </span>
          )}
        </Link>
        <Link to='/profile' className="hover:text-blue-600 transition-colors">👤</Link>
      </div>
    </header>
  )
}
