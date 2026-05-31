export interface Tile {
  id: string;
  name: string;
  price: number;
  color: string;
  pattern: TilePattern;
}

export type TilePattern = 'wave' | 'fern' | 'dot' | 'star';

export interface CartItem {
  tile: Tile;
  quantity: number;
}

export type PaymentMethod = 'credit-card' | 'paypal' | 'apple-pay' | 'bank-transfer';

export interface CheckoutFormData {
  name: string;
  phone: string;
  email: string;
  shippingAddress: string;
  paymentMethod: PaymentMethod;
  cardNumber: string;
  cardholderName: string;
  expiration: string;
  cvv: string;
  projectName: string;
  notes: string;
}

export interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  shippingAddress?: string;
  cardNumber?: string;
  cardholderName?: string;
  expiration?: string;
  cvv?: string;
}

export type GridCell = string | null; // tile id or null for empty
