import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import api from '../../api/axios'

export const validatePromo = createAsyncThunk('promo/validate', async (promoRequest) => {
  const res = await api.post('/api/promo/validate', promoRequest)
  return res.data
})

const promoSlice = createSlice({
  name: 'promo',
  initialState: { applied: null, status: 'idle', error: null },
  reducers: {
    clearPromo: (s) => { s.applied = null; s.status = 'idle'; s.error = null }
  },
  extraReducers: (b) => {
    b.addCase(validatePromo.pending, (s) => { s.status = 'loading' })
     .addCase(validatePromo.fulfilled, (s, a) => { s.status = 'succeeded'; s.applied = a.payload })
     .addCase(validatePromo.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message })
  }
})

export const { clearPromo } = promoSlice.actions
export default promoSlice.reducer
