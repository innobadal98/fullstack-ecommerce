import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProductById } from '../products/productsSlice'
import { addItem } from '../cart/cartSlice'
import { Rating } from '@mui/material'
import toast, { Toaster } from 'react-hot-toast'

export default function ProductDetails() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { product, status } = useSelector((s) => s.products)

  useEffect(() => {
    dispatch(fetchProductById(id))
  }, [dispatch, id])

  const onAdd = () => {
    if (!product) return
    dispatch(
      addItem({
        productId: product.id,
        title: product.title,
        imageUrl: product.imageUrl || product.image || '',
        price: product.price,
        quantity: 1,
      })
    )
    toast.success(`${product.title} added to cart!`, {
      position: 'top-right',
      style: {
        borderRadius: '8px',
        background: '#333',
        color: '#fff',
      },
    })
  }

  // Loader while fetching
  if (status === 'loading' || !product) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Toast container */}
      <Toaster />

      <div className="bg-white p-6 rounded-lg shadow-md">
        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-6">{product.title}</h1>

        <div className="flex flex-col md:flex-row gap-10">
          {/* Product Image */}
          <div className="flex-shrink-0 bg-gray-50 p-4 rounded-lg flex items-center justify-center w-full md:w-96 h-96">
            <img
              src={product.imageUrl || product.image}
              alt={product.title}
              className="object-contain w-full h-full"
            />
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-between w-full md:w-2/3">
            {/* Description */}
            <p className="text-gray-700 mb-4 leading-relaxed">{product.description}</p>

            {/* Category */}
            <p className="text-gray-700 mb-2">
              <strong className="font-semibold text-gray-800">Category:</strong>{' '}
              {product.categoryName || 'N/A'}
            </p>

            {/* Price */}
            <p className="text-gray-800 text-xl font-bold mb-4">
              ₹{product.price?.toLocaleString('en-IN')}
            </p>

            {/* Stock */}
            <p
              className={`mb-4 font-semibold ${
                product.stock > 0 ? 'text-green-600' : 'text-red-500'
              }`}
            >
              {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
            </p>

            {/* Rating Section */}
            <div className="flex items-center gap-2 mb-6">
              <Rating
                name="product-rating"
                value={product.rating || 0}
                precision={0.5}
                readOnly
              />
              <span className="text-gray-600 text-sm">
                ({product.ratingCount || 0} ratings)
              </span>
            </div>

            {/* Add to Cart */}
            <button
              onClick={onAdd}
              className="bg-blue-600 text-white text-sm px-6 py-2 rounded-md hover:bg-blue-700 transition-colors w-full md:w-auto"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
