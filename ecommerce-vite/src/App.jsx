import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import ProductsList from './features/products/ProductsList'
import ProductDetails from './features/product/ProductDetails'
import Cart from './features/cart/Cart'
import Checkout from './Checkout'
import Orders from './features/orders/Orders'
import Footer from './components/Footer'

export default function App(){
  return (
    <>
      <Header />
      
      <main style={{ padding: 16 }}>
        <Routes>
          <Route path='/' element={<ProductsList/>} />
          <Route path='/product/:id' element={<ProductDetails/>} />
          <Route path='/cart' element={<Cart/>} />
          <Route path='/checkout' element={<Checkout/>} />
          <Route path='/orders' element={<Orders/>} />
        </Routes>
      </main>

      <Footer/>
    </>
  )
}
