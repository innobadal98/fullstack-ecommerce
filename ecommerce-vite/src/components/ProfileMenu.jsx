import React from 'react'
import { Link } from 'react-router-dom'

export default function ProfileMenu() {
  return (
    <div className="absolute right-2 top-12 bg-white shadow-lg rounded-md p-2 w-40 z-50">
      <ul className="list-none p-0 m-0 flex flex-col text-gray-700 text-sm">
        <li>
          <Link
            to="/profile"
            className="block px-3 py-2 rounded-md hover:bg-blue-50 hover:text-blue-600 transition-colors"
          >
            Profile
          </Link>
        </li>
        <li>
          <Link
            to="/orders"
            className="block px-3 py-2 rounded-md hover:bg-blue-50 hover:text-blue-600 transition-colors"
          >
            My Orders
          </Link>
        </li>
        <li>
          <a
            href="#logout"
            className="block px-3 py-2 rounded-md hover:bg-red-50 hover:text-red-600 transition-colors"
          >
            Logout
          </a>
        </li>
      </ul>
    </div>
  )
}
