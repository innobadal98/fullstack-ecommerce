// src/components/Header.js
import React, { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {
  NotificationsOutlined,
  ShoppingCartOutlined,
  AccountCircleOutlined,
  LogoutOutlined,
  PersonOutline,
  ListAltOutlined,
} from '@mui/icons-material'

export default function Header() {
  const cartCount = useSelector((s) =>
    s.cart.items.reduce((sum, it) => sum + it.quantity, 0)
  )
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)
  const navigate = useNavigate()

  // close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleMenuClick = (path) => {
    setMenuOpen(false)
    navigate(path)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50
        flex items-center justify-between
        px-6 py-3 border-b border-gray-200
        bg-[#f9fafb] shadow-sm">
      {/* Left - Logo */}
      <div className="flex items-center gap-3">
        <Link to="/">
          <img
            src="https://tse4.mm.bing.net/th/id/OIP.17Z49hdASIEoD7ez2FX_QQHaHa?pid=Api&P=0&h=220"
            alt="logo"
            className="w-10"
          />
        </Link>
        <h3 className="m-0 text-lg font-semibold text-gray-800">E-Commerce</h3>
      </div>

      {/* Right - Icons */}
      <div className="flex items-center gap-5 text-gray-700 relative">
        {/* Notifications */}
        <Link
          to="/notifications"
          className="hover:text-gray-900 transition-colors duration-200"
        >
          <NotificationsOutlined fontSize="medium" />
        </Link>

        {/* Cart */}
        <Link
          to="/cart"
          className="relative hover:text-gray-900 transition-colors duration-200"
        >
          <ShoppingCartOutlined fontSize="medium" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-2.5 bg-gray-800 text-white rounded-full px-1.5 py-0.5 text-xs font-semibold shadow-sm">
              {cartCount}
            </span>
          )}
        </Link>

        {/* Profile Dropdown */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="hover:text-gray-900 bg-gray-50 text-gray-900 duration-200 focus:outline-none"
          >
            <AccountCircleOutlined fontSize="medium" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-3 w-48 bg-white border border-gray-200 rounded-xl shadow-lg z-20 overflow-hidden">
              <button
                onClick={() => handleMenuClick('/profile')}
                className="flex items-center bg-gray-200 w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-150"
              >
                <PersonOutline fontSize="small" className="mr-2 text-gray-600" />
                My Profile
              </button>

              <button
                onClick={() => handleMenuClick('/orders')}
                className="flex bg-gray-200 items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-150"
              >
                <ListAltOutlined fontSize="small" className="mr-2 text-gray-600" />
                My Orders
              </button>

              <button
                onClick={() => {
                  setMenuOpen(false)
                  alert('Logged out! (Add logout logic here)')
                }}
                className="flex bg-gray-200 items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50 transition-colors duration-150"
              >
                <LogoutOutlined fontSize="small" className="mr-2 text-red-500" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
