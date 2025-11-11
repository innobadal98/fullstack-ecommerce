import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios"; // ✅ your Axios base instance

// ✅ Fetch all addresses for a specific user
export const fetchAddressesByUser = createAsyncThunk(
  "address/fetchByUser",
  async (userId, { rejectWithValue }) => {
    try {
      const res = await api.get(`/api/address/user/${userId}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// ✅ Add a new address
export const addAddress = createAsyncThunk(
  "address/add",
  async (addressData, { rejectWithValue }) => {
    try {
      const res = await api.post("/api/address/add", addressData);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// ✅ Slice
const addressSlice = createSlice({
  name: "address",
  initialState: {
    list: [],
    status: "idle",
    error: null,
  },
  reducers: {
    clearAddresses: (state) => {
      state.list = [];
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 📦 Fetch Addresses
      .addCase(fetchAddressesByUser.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchAddressesByUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
      })
      .addCase(fetchAddressesByUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      // 🏠 Add Address
      .addCase(addAddress.pending, (state) => {
        state.status = "loading";
      })
      .addCase(addAddress.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list.push(action.payload);
      })
      .addCase(addAddress.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { clearAddresses } = addressSlice.actions;
export default addressSlice.reducer;
