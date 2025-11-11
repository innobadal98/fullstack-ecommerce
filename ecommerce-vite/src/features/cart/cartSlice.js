import { createSlice } from '@reduxjs/toolkit'
import { loadState, saveState } from '../../utils/localStorage'

const persisted = loadState('cart') || { items: [], totalAmount: 0 }

function calculateTotals(items){
  const totalAmount = items.reduce((s, it) => s + it.price * it.quantity, 0)
  return { items, totalAmount }
}

const cartSlice = createSlice({
  name: 'cart',
  initialState: persisted,
  reducers: {
    addItem: (state, action) => {
      const payload = action.payload
      const exist = state.items.find(i => i.productId === payload.productId)
      if (exist) {
        exist.quantity += payload.quantity
      } else {
        state.items.push({ ...payload })
      }
      const totals = calculateTotals(state.items)
      state.totalAmount = totals.totalAmount
      saveState('cart', state)
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(i => i.productId !== action.payload)
      const totals = calculateTotals(state.items)
      state.totalAmount = totals.totalAmount
      saveState('cart', state)
    },
    updateQuantity: (state, action) => {
      const { productId, quantity } = action.payload
      const item = state.items.find(i => i.productId === productId)
      if (item) item.quantity = Math.max(1, quantity)
      const totals = calculateTotals(state.items)
      state.totalAmount = totals.totalAmount
      saveState('cart', state)
    },
    clearCart: (state) => {
      state.items = []; state.totalAmount = 0
      saveState('cart', state)
    }
  }
})

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer
