'use client';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectSubtotal, selectShipping, selectGrandTotal } from '@/store/cartSlice';
import {
  selectCheckoutForm,
  selectCheckoutErrors,
  updateField,
  setPaymentMethod,
  setErrors,
} from '@/store/checkoutSlice';
import { CheckoutFormData, FormErrors, PaymentMethod } from '@/types';

const PAYMENT_METHODS: { id: PaymentMethod; label: string; icon: string }[] = [
  { id: 'credit-card', label: 'Credit/Debit Card', icon: '💳' },
  { id: 'paypal', label: 'PayPal', icon: '🅿️' },
  { id: 'apple-pay', label: 'Apple Pay', icon: '🍎' },
  { id: 'bank-transfer', label: 'Bank Transfer', icon: '🏦' },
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
    if (!form.cardNumber.trim()) {
      errors.cardNumber = 'Card number is required';
    } else if (!/^\d{13,19}$/.test(form.cardNumber.replace(/\s/g, ''))) {
      errors.cardNumber = 'Invalid card number';
    }
    if (!form.cardholderName.trim()) errors.cardholderName = 'Cardholder name is required';
    if (!form.expiration.trim()) {
      errors.expiration = 'Expiration is required';
    } else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiration)) {
      errors.expiration = 'Use MM/YY format';
    }
    if (!form.cvv.trim()) {
      errors.cvv = 'CVV is required';
    } else if (!/^\d{3,4}$/.test(form.cvv)) {
      errors.cvv = 'Invalid CVV';
    }
  }

  return errors;
};

const OrderSummary = () => {
  const dispatch = useAppDispatch();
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
    <div className="rounded-xl bg-white p-5 shadow-sm border border-stone-200">
      <h2 className="mb-4 font-serif text-lg font-bold uppercase tracking-wider text-stone-800 border-b-2 border-stone-300 pb-2">
        Order Summary
      </h2>

      {/* Customer Info */}
      <div className="space-y-2 mb-4">
        <InlineField
          label="Customer Name:"
          value={form.name}
          onChange={(v) => handleChange('name', v)}
          error={errors.name}
        />
        <div className="grid grid-cols-2 gap-2">
          <InlineField
            label="Phone:"
            value={form.phone}
            onChange={(v) => handleChange('phone', v)}
            type="tel"
          />
          <InlineField
            label="Email:"
            value={form.email}
            onChange={(v) => handleChange('email', v)}
            error={errors.email}
            type="email"
          />
        </div>
        <InlineField
          label="Shipping Address:"
          value={form.shippingAddress}
          onChange={(v) => handleChange('shippingAddress', v)}
          error={errors.shippingAddress}
        />
        <InlineField
          label="Project Notes:"
          value={form.notes}
          onChange={(v) => handleChange('notes', v)}
        />
      </div>

      {/* Divider */}
      <div className="border-t border-stone-300 my-3" />

      {/* Totals */}
      <div className="space-y-1 mb-4 text-sm">
        <div className="flex justify-end gap-3">
          <span className="font-bold uppercase tracking-wider text-stone-600 text-xs">Subtotal:</span>
          <span className="font-medium text-stone-800 w-24 text-right">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-end gap-3">
          <span className="font-bold uppercase tracking-wider text-stone-600 text-xs">Shipping:</span>
          <span className="font-medium text-stone-800 w-24 text-right">${shipping === 0 ? '$0.00' : `$${shipping.toFixed(2)}`}</span>
        </div>
        <div className="flex justify-end gap-3">
          <span className="font-bold uppercase tracking-wider text-stone-700 text-xs">Grand Total:</span>
          <span className="font-bold text-stone-800 w-24 text-right">${grandTotal.toFixed(2)}</span>
        </div>
      </div>

      {/* Payment Method */}
      <div className="border-2 border-stone-300 rounded-lg p-3 mb-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-3 text-center">
          Select Payment Method:
        </h3>

        {/* Top row: Credit Card / PayPal */}
        <div className="grid grid-cols-2 gap-2 mb-2">
          {PAYMENT_METHODS.slice(0, 2).map((method) => (
            <label
              key={method.id}
              className={`flex items-center gap-2 rounded-lg p-2 text-xs font-medium cursor-pointer transition-all border ${
                form.paymentMethod === method.id
                  ? 'border-stone-800 bg-stone-50'
                  : 'border-stone-200 hover:bg-stone-50'
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                checked={form.paymentMethod === method.id}
                onChange={() => dispatch(setPaymentMethod(method.id))}
                className="accent-stone-800"
              />
              <span>{method.icon}</span>
              <span className="uppercase tracking-wide">{method.label}</span>
            </label>
          ))}
        </div>

        {/* Card details (only for credit card) */}
        {form.paymentMethod === 'credit-card' && (
          <div className="space-y-2 mb-3 mt-3">
            <InputField
              label="Card Number"
              value={form.cardNumber}
              onChange={(v) => handleChange('cardNumber', v)}
              error={errors.cardNumber}
              placeholder="1234 4556 7723 8990"
            />
            <div className="grid grid-cols-2 gap-2">
              <InputField
                label="Expiration"
                value={form.expiration}
                onChange={(v) => handleChange('expiration', v)}
                error={errors.expiration}
                placeholder="MM/YY"
              />
              <InputField
                label="CVV"
                value={form.cvv}
                onChange={(v) => handleChange('cvv', v)}
                error={errors.cvv}
                placeholder="123"
              />
            </div>
          </div>
        )}

        {/* Bottom row: Apple Pay / Bank Transfer */}
        <div className="grid grid-cols-2 gap-2">
          {PAYMENT_METHODS.slice(2).map((method) => (
            <label
              key={method.id}
              className={`flex items-center gap-2 rounded-lg p-2 text-xs font-medium cursor-pointer transition-all border ${
                form.paymentMethod === method.id
                  ? 'border-stone-800 bg-stone-50'
                  : 'border-stone-200 hover:bg-stone-50'
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                checked={form.paymentMethod === method.id}
                onChange={() => dispatch(setPaymentMethod(method.id))}
                className="accent-stone-800"
              />
              <span>{method.icon}</span>
              <span className="uppercase tracking-wide">{method.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        className="w-full rounded-lg bg-[#2C3E6B] py-3 text-sm font-bold uppercase tracking-wider text-white hover:bg-[#1F2D4F] transition-colors"
      >
        Place Secure Order
      </button>
    </div>
  );
};

/* ---- Inline Field (label : ____) ---- */

interface InlineFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
}

const InlineField = ({ label, value, onChange, error, type = 'text' }: InlineFieldProps) => (
  <div>
    <div className="flex items-center gap-2">
      <span className="text-[10px] font-bold uppercase tracking-wider text-stone-600 whitespace-nowrap">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`flex-1 border-b bg-transparent px-1 py-0.5 text-xs text-stone-800 focus:outline-none ${
          error ? 'border-red-400' : 'border-stone-300 focus:border-stone-600'
        }`}
      />
    </div>
    {error && <p className="mt-0.5 text-[10px] text-red-500 text-right">{error}</p>}
  </div>
);

/* ---- Input Field Component ---- */

interface InputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
}

const InputField = ({ label, value, onChange, error, placeholder, type = 'text' }: InputFieldProps) => (
  <div>
    <label className="mb-1 block text-xs font-medium text-stone-600">{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full rounded-lg border px-3 py-2 text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-1 transition-colors ${
        error
          ? 'border-red-400 focus:ring-red-400'
          : 'border-stone-300 focus:ring-stone-400'
      }`}
    />
    {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
  </div>
);

export default OrderSummary;
