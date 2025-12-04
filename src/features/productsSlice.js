// features/productsSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [] // each item: { id, userId, name, ... }
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addProduct: (state, action) => {
      state.items.push(action.payload);
    },
    setProducts: (state, action) => {
      state.items = action.payload;
    },
    updateProduct: (state, action) => {
      const index = state.items.findIndex(p => p.id === action.payload.id);
      if (index !== -1) state.items[index] = action.payload;
    },
    deleteProduct: (state, action) => {
      state.items = state.items.filter(p => p.id !== action.payload);
    },
  },
});

export const { addProduct, setProducts, updateProduct, deleteProduct } = productsSlice.actions;
export default productsSlice.reducer;
