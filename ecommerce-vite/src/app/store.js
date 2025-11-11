import { configureStore } from '@reduxjs/toolkit'
import productsReducer from '../features/products/productsSlice'
import cartReducer from '../features/cart/cartSlice'
import ordersReducer from '../features/orders/ordersSlice'
import promoReducer from '../features/promo/promoSlice'
import addressReducer from "../features/address/addressSlice"; // ✅ add this line


const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    orders: ordersReducer,
    promo: promoReducer,
    address: addressReducer,
  }
})

export default store
