import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const item = state.items.find((entry) => entry.id === action.payload.id)
      if (item) item.quantity += 1
      else state.items.push({ ...action.payload, quantity: 1 })
    },
    increment: (state, action) => {
      const item = state.items.find((entry) => entry.id === action.payload)
      if (item) item.quantity += 1
    },
    decrement: (state, action) => {
      const item = state.items.find((entry) => entry.id === action.payload)
      if (!item) return
      if (item.quantity > 1) item.quantity -= 1
      else state.items = state.items.filter((entry) => entry.id !== action.payload)
    },
    removeItem: (state, action) => {
      state.items = state.items.filter((entry) => entry.id !== action.payload)
    },
  },
})

export const { addItem, increment, decrement, removeItem } = cartSlice.actions
export default cartSlice.reducer
