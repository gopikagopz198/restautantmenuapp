import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [], // {id, name, price, img, quantity}
  totalQuantity: 0,
  totalAmount: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const item = action.payload;
      const existing = state.items.find(i => i.id === item.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...item, quantity: 1 });
      }

      state.totalQuantity += 1;
      state.totalAmount += item.price;
    },

    removeItem: (state, action) => {
      const id = action.payload;
      const existing = state.items.find(i => i.id === id);

      if (existing) {
        state.totalQuantity -= existing.quantity;
        state.totalAmount -= existing.price * existing.quantity;
        state.items = state.items.filter(i => i.id !== id);
      }
    },

    increaseQty: (state, action) => {
      const existing = state.items.find(i => i.id === action.payload);
      if (existing) {
        existing.quantity += 1;
        state.totalQuantity += 1;
        state.totalAmount += existing.price;
      }
    },

    decreaseQty: (state, action) => {
      const existing = state.items.find(i => i.id === action.payload);
      if (existing && existing.quantity > 1) {
        existing.quantity -= 1;
        state.totalQuantity -= 1;
        state.totalAmount -= existing.price;
      }
    },

    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
    },
  },
});

export const { addItem, removeItem, increaseQty, decreaseQty, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
