import React from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addItem } from '../features/cart/cartSlice'
import toast, { Toaster } from 'react-hot-toast'

export default function ProductCard({ product, loading = false }) {
  const dispatch = useDispatch()

  const addToCart = (e) => {
    e.preventDefault()
    dispatch(addItem({
      productId: product.id,
      title: product.title,
      imageUrl: product.imageUrl || product.image || '',
      price: product.price,
      quantity: 1
    }))

    //  Show toast notification
    toast.success(`${product.title} added to cart!`, {
      position: 'top-right',
      style: {
        borderRadius: '8px',
        background: '#333',
        color: '#fff',
      },
    })
  }

  //  Loader (while data loads)
  if (loading) {
    return (
      <div className="p-4 border border-gray-200 rounded-lg shadow-sm bg-white flex items-center justify-center h-72">
        <div className="w-8 h-8 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <>
      {/* Toaster handles all toasts in this component */}
      <Toaster />

      <Link
        to={`/product/${product.id}`}
        className="no-underline text-inherit"
      >
        <div className="p-4 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between bg-white h-full">
          {/* Product Image */}
          <div className="w-full h-48 flex items-center justify-center bg-gray-50 rounded-md overflow-hidden">
            <img
              src={product.imageUrl || product.image}
              alt={product.title}
              className="object-contain w-full h-full"
            />
          </div>

          {/* Product Info */}
          <div className="mt-3 flex flex-col flex-grow">
            <h4 className="text-base font-semibold text-gray-800 line-clamp-2 mb-1">
              {product.title}
            </h4>
            <p className="text-lg font-bold text-gray-900 mb-3">${product.price}</p>

            {/* Buttons */}
            <div className="flex justify-between mt-auto gap-2">
              <button
                onClick={addToCart}
                className="bg-blue-600 text-white text-sm px-3 py-1.5 rounded-md hover:bg-blue-700 transition-colors"
              >
                Add To Cart
              </button>
              <Link to={`/product/${product.id}`}>
                <button className="bg-gray-100 text-gray-700 text-sm px-3 py-1.5 rounded-md hover:bg-gray-200 transition-colors">
                  Details
                </button>
              </Link>
            </div>
          </div>
        </div>
      </Link>
    </>
  )
}
