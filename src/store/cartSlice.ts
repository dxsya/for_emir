import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem } from '@/types';
import { INITIAL_CART_ITEMS, SHIPPING_THRESHOLD, SHIPPING_COST } from '@/constants/tiles';

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: INITIAL_CART_ITEMS,
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    updateQuantity: (state, action: PayloadAction<{ tileId: string; quantity: number }>) => {
      const item = state.items.find((i) => i.tile.id === action.payload.tileId);
      if (item && action.payload.quantity >= 1) {
        item.quantity = action.payload.quantity;
      }
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((i) => i.tile.id !== action.payload);
    },
    addItem: (state, action: PayloadAction<CartItem>) => {
      const existing = state.items.find((i) => i.tile.id === action.payload.tile.id);
      if (existing) {
        existing.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
    },
  },
});

export const { updateQuantity, removeItem, addItem } = cartSlice.actions;

// Selectors
export const selectCartItems = (state: { cart: CartState }) => state.cart.items;

export const selectSubtotal = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, item) => sum + item.tile.price * item.quantity, 0);

export const selectShipping = (state: { cart: CartState }) => {
  const subtotal = selectSubtotal(state);
  return subtotal > SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
};

export const selectGrandTotal = (state: { cart: CartState }) =>
  selectSubtotal(state) + selectShipping(state);

export default cartSlice.reducer;
