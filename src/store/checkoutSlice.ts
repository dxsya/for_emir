import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CheckoutFormData, FormErrors, PaymentMethod } from '@/types';

interface CheckoutState {
  form: CheckoutFormData;
  errors: FormErrors;
}

const initialState: CheckoutState = {
  form: {
    name: '',
    phone: '',
    email: '',
    shippingAddress: '',
    paymentMethod: 'credit-card',
    cardNumber: '',
    cardholderName: '',
    expiration: '',
    cvv: '',
    projectName: '',
    notes: '',
  },
  errors: {},
};

export const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    updateField: (
      state,
      action: PayloadAction<{ field: keyof CheckoutFormData; value: string }>
    ) => {
      const { field, value } = action.payload;
      (state.form[field] as string) = value;
      // Clear error on change
      if (field in state.errors) {
        delete state.errors[field as keyof FormErrors];
      }
    },
    setPaymentMethod: (state, action: PayloadAction<PaymentMethod>) => {
      state.form.paymentMethod = action.payload;
    },
    setErrors: (state, action: PayloadAction<FormErrors>) => {
      state.errors = action.payload;
    },
    clearErrors: (state) => {
      state.errors = {};
    },
  },
});

export const { updateField, setPaymentMethod, setErrors, clearErrors } = checkoutSlice.actions;

export const selectCheckoutForm = (state: { checkout: CheckoutState }) => state.checkout.form;
export const selectCheckoutErrors = (state: { checkout: CheckoutState }) => state.checkout.errors;

export default checkoutSlice.reducer;
