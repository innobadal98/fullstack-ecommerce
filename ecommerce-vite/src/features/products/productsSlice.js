import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import api from '../../api/axios'

export const fetchProducts = createAsyncThunk('products/fetchAll', async (category='') => {
  const params = category ? { category } : {}
  const res = await api.get('/api/products', { params })
  console.log(res.data);
  
  return res.data
})

export const fetchProductById = createAsyncThunk('products/fetchById', async (id) => {
  const res = await api.get(`/api/products/${id}`)
  return res.data
})

const productsSlice = createSlice({
  name: 'products',
  initialState: { list: [], status: 'idle', product: null, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (s) => { s.status = 'loading' })
      .addCase(fetchProducts.fulfilled, (s, a) => { s.status = 'succeeded'; s.list = a.payload })
      .addCase(fetchProducts.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message })

      .addCase(fetchProductById.pending, (s) => { s.product = null; s.status = 'loading' })
      .addCase(fetchProductById.fulfilled, (s, a) => { s.status = 'succeeded'; s.product = a.payload })
      .addCase(fetchProductById.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message })
  }
})

export default productsSlice.reducer
