import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import gridReducer from './gridSlice';
import checkoutReducer from './checkoutSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    grid: gridReducer,
    checkout: checkoutReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
