'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectCartItems, selectSubtotal, selectShipping, selectGrandTotal, updateQuantity, removeItem } from '@/store/cartSlice';
import {
  selectCheckoutForm,
  selectCheckoutErrors,
  updateField,
  setPaymentMethod,
  setErrors,
} from '@/store/checkoutSlice';
import { CheckoutFormData, FormErrors, PaymentMethod } from '@/types';
import TilePatternSvg from './TilePatternSvg';

const PAYMENT_METHODS: { id: PaymentMethod; label: string }[] = [
  { id: 'credit-card', label: 'Credit Card' },
  { id: 'paypal', label: 'PayPal' },
  { id: 'apple-pay', label: 'Apple Pay' },
  { id: 'bank-transfer', label: 'Bank Transfer' },
];

const validateForm = (form: CheckoutFormData): FormErrors => {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = 'Name is required';
  if (!form.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Invalid email format';
  }
  if (!form.shippingAddress.trim()) errors.shippingAddress = 'Address is required';
  if (form.paymentMethod === 'credit-card') {
    if (!form.cardNumber.trim()) errors.cardNumber = 'Card number is required';
    else if (!/^\d{13,19}$/.test(form.cardNumber.replace(/\s/g, ''))) errors.cardNumber = 'Invalid card number';
    if (!form.cardholderName.trim()) errors.cardholderName = 'Cardholder name is required';
    if (!form.expiration.trim()) errors.expiration = 'Expiration is required';
    else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiration)) errors.expiration = 'Use MM/YY format';
    if (!form.cvv.trim()) errors.cvv = 'CVV is required';
    else if (!/^\d{3,4}$/.test(form.cvv)) errors.cvv = 'Invalid CVV';
  }
  return errors;
};

const MobileOrderForm = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectSubtotal);
  const shipping = useAppSelector(selectShipping);
  const grandTotal = useAppSelector(selectGrandTotal);
  const form = useAppSelector(selectCheckoutForm);
  const errors = useAppSelector(selectCheckoutErrors);

  const handleChange = (field: keyof CheckoutFormData, value: string) => {
    dispatch(updateField({ field, value }));
  };

  const handleSubmit = () => {
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      dispatch(setErrors(validationErrors));
      return;
    }
    alert('Order placed successfully!');
  };

  return (
    <div className="px-4 py-6 space-y-6">
      {/* Title */}
      <div className="text-center">
        <h1 className="font-serif text-2xl font-bold tracking-wide text-stone-800 leading-tight">
          Ceramic Tile Order Form
        </h1>
        <p className="text-xs text-stone-500 uppercase tracking-widest mt-1">The Artisan Kiln</p>
      </div>

      {/* Customer Info */}
      <section className="rounded-xl bg-white p-5 shadow-sm border border-stone-100">
        <h2 className="text-sm font-medium uppercase tracking-wider text-stone-500 mb-4">
          Customer Information
        </h2>
        <div className="space-y-3">
          <MobileInput
            label="Full Name"
            value={form.name}
            onChange={(v) => handleChange('name', v)}
            error={errors.name}
            placeholder="John Doe"
          />
          <MobileInput
            label="Phone"
            value={form.phone}
            onChange={(v) => handleChange('phone', v)}
            placeholder="+1 (555) 000-0000"
            type="tel"
          />
          <MobileInput
            label="Email"
            value={form.email}
            onChange={(v) => handleChange('email', v)}
            error={errors.email}
            placeholder="john@example.com"
            type="email"
          />
          <MobileInput
            label="Shipping Address"
            value={form.shippingAddress}
            onChange={(v) => handleChange('shippingAddress', v)}
            error={errors.shippingAddress}
            placeholder="123 Main St, City, State, ZIP"
          />
        </div>
      </section>

      {/* Tiles */}
      <section className="rounded-xl bg-white p-5 shadow-sm border border-stone-100">
        <h2 className="text-sm font-medium uppercase tracking-wider text-stone-500 mb-4">
          Your Tiles
        </h2>
        <AnimatePresence mode="popLayout">
          {items.map((item) => (
            <motion.div
              key={item.tile.id}
              layout
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3 border-b border-stone-100 py-3 last:border-0"
            >
              <TilePatternSvg pattern={item.tile.pattern} color={item.tile.color} size={40} className="rounded flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-stone-800">{item.tile.name}</p>
                <p className="text-xs text-stone-500">${item.tile.price.toFixed(2)}/sq ft</p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => dispatch(updateQuantity({ tileId: item.tile.id, quantity: item.quantity - 1 }))}
                  disabled={item.quantity <= 1}
                  className="h-6 w-6 rounded border border-stone-300 text-xs text-stone-600 hover:bg-stone-100 disabled:opacity-40"
                >
                  −
                </button>
                <span className="w-8 text-center text-sm font-medium text-stone-800">
                  {item.quantity}
                </span>
                <button
                  onClick={() => dispatch(updateQuantity({ tileId: item.tile.id, quantity: item.quantity + 1 }))}
                  className="h-6 w-6 rounded border border-stone-300 text-xs text-stone-600 hover:bg-stone-100"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => dispatch(removeItem(item.tile.id))}
                className="text-stone-400 hover:text-red-500 transition-colors ml-1"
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
          <p className="py-6 text-center text-sm text-stone-400">Your cart is empty</p>
        )}
      </section>

      {/* Summary */}
      <section className="rounded-xl bg-white p-5 shadow-sm border border-stone-100">
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-stone-600">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-stone-600">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div className="flex justify-between text-base font-semibold text-stone-800 pt-2 border-t border-stone-200">
            <span>Grand Total</span>
            <span>${grandTotal.toFixed(2)}</span>
          </div>
        </div>
      </section>

      {/* Payment */}
      <section className="rounded-xl bg-white p-5 shadow-sm border border-stone-100">
        <h2 className="text-sm font-medium uppercase tracking-wider text-stone-500 mb-4">
          Payment Method
        </h2>
        <div className="grid grid-cols-2 gap-2 mb-4">
          {PAYMENT_METHODS.map((method) => (
            <button
              key={method.id}
              onClick={() => dispatch(setPaymentMethod(method.id))}
              className={`rounded-lg p-3 text-xs font-medium transition-all ${
                form.paymentMethod === method.id
                  ? 'bg-stone-800 text-white'
                  : 'bg-stone-50 text-stone-600 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              {method.label}
            </button>
          ))}
        </div>

        {form.paymentMethod === 'credit-card' && (
          <div className="space-y-3">
            <MobileInput
              label="Card Number"
              value={form.cardNumber}
              onChange={(v) => handleChange('cardNumber', v)}
              error={errors.cardNumber}
              placeholder="4242 4242 4242 4242"
            />
            <MobileInput
              label="Cardholder Name"
              value={form.cardholderName}
              onChange={(v) => handleChange('cardholderName', v)}
              error={errors.cardholderName}
              placeholder="John Doe"
            />
            <div className="grid grid-cols-2 gap-3">
              <MobileInput
                label="Expiration"
                value={form.expiration}
                onChange={(v) => handleChange('expiration', v)}
                error={errors.expiration}
                placeholder="MM/YY"
              />
              <MobileInput
                label="CVV"
                value={form.cvv}
                onChange={(v) => handleChange('cvv', v)}
                error={errors.cvv}
                placeholder="123"
              />
            </div>
          </div>
        )}
      </section>

      {/* Project Info */}
      <section className="rounded-xl bg-white p-5 shadow-sm border border-stone-100">
        <div className="space-y-3">
          <MobileInput
            label="Project Name"
            value={form.projectName}
            onChange={(v) => handleChange('projectName', v)}
            placeholder="Kitchen Renovation"
          />
          <div>
            <label className="mb-1 block text-xs font-medium text-stone-600">Notes</label>
            <textarea
              value={form.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
              placeholder="Special instructions..."
              rows={3}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-1 focus:ring-stone-400 resize-none"
            />
          </div>
        </div>
      </section>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        className="w-full rounded-lg bg-stone-800 py-4 text-sm font-semibold uppercase tracking-wider text-white hover:bg-stone-700 transition-colors"
      >
        Complete Order
      </button>
    </div>
  );
};

/* ---- Mobile Input ---- */
interface MobileInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
}

const MobileInput = ({ label, value, onChange, error, placeholder, type = 'text' }: MobileInputProps) => (
  <div>
    <label className="mb-1 block text-xs font-medium text-stone-600">{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full rounded-lg border px-3 py-2.5 text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-1 transition-colors ${
        error ? 'border-red-400 focus:ring-red-400' : 'border-stone-300 focus:ring-stone-400'
      }`}
    />
    {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
  </div>
);

export default MobileOrderForm;
