// src/features/products/ProductsList.js
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from './productsSlice'
import ProductCard from '../../components/ProductCard'

export default function ProductsList() {
  const dispatch = useDispatch()
  const { list, status } = useSelector((s) => s.products)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')

  useEffect(() => {
    dispatch(fetchProducts(category))
  }, [dispatch, category])

  const filtered = list.filter((p) =>
    p.title?.toLowerCase().includes(query.toLowerCase())
  )

  const categories = Array.from(
    new Set(list.map((p) => p.categoryName || p.category).filter(Boolean))
  )

  return (
    <div className="mt-6 container mx-auto px-4 py-8">
      {/* Sticky Search + Filter Bar */}
      <div
        className="
          sticky top-[65px] z-40
          bg-[#f9fafb] 
          flex flex-col sm:flex-row gap-1 mb-6 
          py-3 px-4 
          border border-gray-200 rounded-lg shadow-sm
        "
      >
        <input
          type="text"
          placeholder="Search products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Page Title */}
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Products</h1>

      {/* Loader */}
      {status === 'loading' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="p-4 border border-gray-200 rounded-lg shadow-sm bg-white h-72 animate-pulse"
            >
              <div className="bg-gray-200 h-40 w-full rounded-md mb-4"></div>
              <div className="bg-gray-200 h-4 w-3/4 mb-2"></div>
              <div className="bg-gray-200 h-4 w-1/2"></div>
            </div>
          ))}
        </div>
      )}

      {/* Products Grid */}
      {status !== 'loading' && (
        <>
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500 mt-10 text-lg">
              No products found 😢
            </div>
          )}
        </>
      )}
    </div>
  )
}
