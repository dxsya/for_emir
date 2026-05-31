'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  selectCartItems,
  selectSubtotal,
  selectShipping,
  selectGrandTotal,
  updateQuantity,
  removeItem,
  addItem,
} from '@/store/cartSlice';
import { TILES } from '@/constants/tiles';
import TilePatternSvg from './TilePatternSvg';

const ShoppingCart = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectSubtotal);
  const shipping = useAppSelector(selectShipping);
  const grandTotal = useAppSelector(selectGrandTotal);

  const handleAddNewTile = () => {
    const notInCart = TILES.filter((t) => !items.some((i) => i.tile.id === t.id));
    if (notInCart.length > 0) {
      dispatch(addItem({ tile: notInCart[0], quantity: 1 }));
    }
  };

  return (
    <div className="rounded-xl bg-white p-5 shadow-sm border border-stone-200">
      {/* Table header */}
      <div className="hidden lg:grid grid-cols-[60px_1fr_80px_80px_auto] items-center gap-3 border-b-2 border-stone-300 pb-2 mb-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-stone-600">Tile Collection</span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-stone-600">Item</span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-stone-600 text-center">Quantity<br />(sq. ft.)</span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-stone-600 text-center">Unit Price<br />($)</span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-stone-600 text-center">Actions</span>
      </div>

      <AnimatePresence mode="popLayout">
        {items.map((item) => (
          <motion.div
            key={item.tile.id}
            layout
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20, height: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-[auto_1fr] lg:grid-cols-[60px_1fr_80px_80px_auto] items-center gap-3 border-b border-stone-200 py-3"
          >
            {/* Tile name (below image on desktop) */}
            <div className="flex flex-col items-center gap-1">
              <TilePatternSvg pattern={item.tile.pattern} color={item.tile.color} size={48} className="rounded" />
              <span className="hidden lg:block text-[10px] font-bold uppercase tracking-wide text-stone-700 text-center leading-tight">
                {item.tile.name}
              </span>
            </div>

            {/* Item image large — on mobile show name + price */}
            <div className="min-w-0 lg:flex lg:justify-center">
              <span className="lg:hidden text-sm font-medium text-stone-800">{item.tile.name}</span>
              <span className="lg:hidden text-xs text-stone-500 block">${item.tile.price.toFixed(2)}/sq ft</span>
              <TilePatternSvg pattern={item.tile.pattern} color={item.tile.color} size={56} className="rounded hidden lg:block" />
            </div>

            {/* Quantity */}
            <div className="flex items-center justify-center col-span-2 lg:col-span-1">
              <input
                type="number"
                min={1}
                value={item.quantity}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  if (!isNaN(val) && val >= 1) {
                    dispatch(updateQuantity({ tileId: item.tile.id, quantity: val }));
                  }
                }}
                className="h-8 w-16 rounded border border-stone-300 text-center text-sm font-medium text-stone-800 focus:outline-none focus:ring-1 focus:ring-stone-400 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
            </div>

            {/* Unit Price */}
            <div className="hidden lg:flex items-center justify-center">
              <span className="text-sm font-medium text-stone-700">${item.tile.price.toFixed(2)}</span>
            </div>

            {/* Actions: Add (+1) / Remove */}
            <div className="hidden lg:flex items-center gap-1 justify-center">
              <button
                onClick={() =>
                  dispatch(updateQuantity({ tileId: item.tile.id, quantity: item.quantity + 1 }))
                }
                className="flex h-7 w-7 items-center justify-center rounded bg-green-100 text-green-700 hover:bg-green-200 transition-colors text-xs font-bold"
                title="Add"
              >
                +
              </button>
              <button
                onClick={() => dispatch(removeItem(item.tile.id))}
                className="flex h-7 w-7 items-center justify-center rounded bg-red-100 text-red-600 hover:bg-red-200 transition-colors text-xs font-bold"
                title="Remove"
              >
                ×
              </button>
            </div>

            {/* Mobile remove */}
            <button
              onClick={() => dispatch(removeItem(item.tile.id))}
              className="lg:hidden flex h-7 w-7 items-center justify-center rounded text-stone-400 hover:text-red-500 hover:bg-red-50 transition-colors"
              aria-label={`Remove ${item.tile.name}`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </motion.div>
        ))}
      </AnimatePresence>

      {items.length === 0 && (
        <p className="py-8 text-center text-stone-400 text-sm">Your cart is empty</p>
      )}

      {/* Add New Tile + Totals */}
      <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
        <button
          onClick={handleAddNewTile}
          disabled={items.length >= TILES.length}
          className="flex items-center gap-2 rounded-lg border border-dashed border-stone-400 px-4 py-2 text-xs font-medium uppercase tracking-wider text-stone-600 hover:bg-stone-50 hover:border-stone-500 transition-colors disabled:opacity-40"
        >
          <span className="text-base">+</span> Add New Tile to Cart
        </button>

        <div className="text-right text-sm space-y-1">
          <div className="flex justify-end gap-4">
            <span className="font-medium uppercase tracking-wider text-stone-500 text-xs">Subtotal:</span>
            <span className="font-medium text-stone-800 w-24 text-right">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-end gap-4">
            <span className="font-medium uppercase tracking-wider text-stone-500 text-xs">Shipping:</span>
            <span className="font-medium text-stone-800 w-24 text-right">{shipping === 0 ? '$0.00' : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div className="flex justify-end gap-4 border-t border-stone-200 pt-1">
            <span className="font-bold uppercase tracking-wider text-stone-700 text-xs">Grand Total:</span>
            <span className="font-bold text-stone-800 w-24 text-right">${grandTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
