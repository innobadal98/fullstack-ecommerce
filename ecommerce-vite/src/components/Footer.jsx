// src/components/Footer.js
import React from 'react'
import { Link } from 'react-router-dom'
import {
  Facebook,
  Instagram,
  Twitter,
  YouTube,
  ShoppingBagOutlined,
} from '@mui/icons-material'

export default function Footer() {
  return (
    <footer className="bg-[#111827] text-gray-300 mt-10">
      {/* Main Footer Section */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Brand / About */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <ShoppingBagOutlined className="text-white" />
            <h3 className="text-xl font-semibold text-white">E-Commerce</h3>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            Your one-stop shop for quality products at the best prices.  
            Fast delivery, secure payments, and great service — every time.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-3">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                to="/"
                className="hover:text-white transition-colors duration-150"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/orders"
                className="hover:text-white transition-colors duration-150"
              >
                My Orders
              </Link>
            </li>
            <li>
              <Link
                to="/cart"
                className="hover:text-white transition-colors duration-150"
              >
                Cart
              </Link>
            </li>
            <li>
              <Link
                to="/profile"
                className="hover:text-white transition-colors duration-150"
              >
                Profile
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-3">
            Customer Support
          </h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>📞 +91-9876543210</li>
            <li>📧 support@ecommerce.com</li>
            <li>Mon – Fri: 9:00 AM – 6:00 PM</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-3">
            Follow Us
          </h4>
          <div className="flex items-center gap-4 text-gray-400">
            <a href="#" className="hover:text-white transition-colors">
              <Facebook />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <Instagram />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <Twitter />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <YouTube />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 py-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} <strong className="text-white">E-Commerce</strong>. All rights reserved.
      </div>
    </footer>
  )
}
