import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import api from '../../api/axios'

export const placeOrder = createAsyncThunk('orders/place', async (orderRequest) => {
  console.log(orderRequest)
  const res = await api.post('/api/orders', orderRequest)

  return res.data
})

export const fetchOrdersByUser = createAsyncThunk('orders/fetchByUser', async (userId) => {
  const res = await api.get(`/api/orders/user/${userId}`)
  return res.data
})

// cancel order
export const cancelOrder = createAsyncThunk('orders/cancel', async (orderId) => {
  const res = await api.put(`/api/orders/${orderId}/cancel`)
  return { orderId, data: res.data }
})


const ordersSlice = createSlice({
  name: 'orders',
  initialState: { list: [], status: 'idle', error: null },
  extraReducers: (builder) => {
    builder
      .addCase(placeOrder.pending, (s) => { s.status = 'loading' })
      .addCase(placeOrder.fulfilled, (s, a) => { s.status = 'succeeded'; s.list.unshift(a.payload) })
      .addCase(placeOrder.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message })

      .addCase(fetchOrdersByUser.pending, (s) => { s.status = 'loading' })
      .addCase(fetchOrdersByUser.fulfilled, (s, a) => { s.status = 'succeeded'; s.list = a.payload })
      .addCase(fetchOrdersByUser.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message })


      .addCase(cancelOrder.fulfilled, (s, a) => {
        const index = s.list.findIndex(o => o.id === a.payload.orderId)
        if (index !== -1) {
          s.list[index].status = 'CANCELLED'
        }
      })
  },
})

export default ordersSlice.reducer
