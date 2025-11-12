import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeItem, updateQuantity } from './cartSlice'
import { Link, useNavigate } from 'react-router-dom'

export default function Cart() {
  const cart = useSelector((s) => s.cart)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const onInc = (id, qty) =>
    dispatch(updateQuantity({ productId: id, quantity: qty + 1 }))
  const onDec = (id, qty) =>
    dispatch(updateQuantity({ productId: id, quantity: Math.max(1, qty - 1) }))
  const onRemove = (id) => dispatch(removeItem(id))
  const onCheckout = () => navigate('/checkout')

  return (
    <div className="mt-6 container mx-auto px-4 py-10 bg-white min-h-screen">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 tracking-tight">
        🛒 Your Cart
      </h2>

      {cart.items.length === 0 ? (
        <div className="text-center text-gray-500 text-lg mt-16">
          Cart is empty —{' '}
          <Link to="/" className="text-blue-600 hover:underline">
            Go Shopping
          </Link>
        </div>
      ) : (
        <div className="mt-6 bg-white p-6 rounded-xl shadow-md border border-gray-200">
          {/* Cart Items */}
          <div className="divide-y divide-gray-100">
            {cart.items.map((it) => (
              <div
                key={it.productId}
                className="flex flex-col sm:flex-row gap-4 items-center py-5 px-3 rounded-lg hover:bg-gray-50 transition-all duration-200"
              >
                {/* Product Image */}
                <img
                  src={it.imageUrl}
                  alt={it.title}
                  className="w-24 h-24 object-contain bg-gray-100 rounded-md shadow-sm hover:shadow-md transition-shadow"
                />

                {/* Product Info */}
                <div className="flex-1 w-full">
                  <h4 className="text-lg font-semibold text-gray-900 mb-1">
                    {it.title}
                  </h4>
                  <p className="text-gray-600 text-sm mb-2">
                    Price: ${it.price}
                  </p>

                  {/* Quantity Controls */}
                  <div className="flex items-center mt-2">
                    <button
                      onClick={() => onDec(it.productId, it.quantity)}
                      className="px-3 py-1.5 border border-gray-400 text-gray-800 font-semibold rounded-l-md bg-gray-100 hover:bg-gray-200 active:bg-gray-300 transition-all"
                    >
                      −
                    </button>
                    <span className="px-5 py-1.5 border-t border-b border-gray-400 bg-white text-gray-900 font-medium">
                      {it.quantity}
                    </span>
                    <button
                      onClick={() => onInc(it.productId, it.quantity)}
                      className="px-3 py-1.5 border border-gray-400 text-gray-800 font-semibold rounded-r-md bg-gray-100 hover:bg-gray-200 active:bg-gray-300 transition-all"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Subtotal + Remove */}
                <div className="text-right sm:text-left">
                  <p className="font-semibold text-gray-900 mb-1">
                    Subtotal: ${(it.price * it.quantity).toFixed(2)}
                  </p>
                  <button
                    onClick={() => onRemove(it.productId)}
                    className="text-red-500 text-sm hover:text-red-600 hover:underline transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Grand Total */}
          <div className="flex flex-col sm:flex-row justify-between items-center mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 sm:mb-0">
              Grand Total:{' '}
              <span className="text-green-600">
                ${cart.totalAmount.toFixed(2)}
              </span>
            </h3>

            <div className="flex gap-3">
              <button
                onClick={onCheckout}
                className="bg-blue-600 text-white px-6 py-2.5 rounded-md shadow-sm hover:bg-blue-700 hover:shadow-md transition-all duration-200"
              >
                Proceed to Checkout
              </button>
              <Link to="/">
                <button className="border border-gray-400 text-gray-800 px-6 py-2.5 rounded-md bg-white hover:bg-gray-100 hover:text-gray-900 transition-all duration-200">
                  Continue Shopping
                </button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
