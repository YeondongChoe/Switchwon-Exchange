// ===== Request Types =====

/* User */
export interface LoginRequest {
  email: string;
}

/* Order */
export interface CreateOrderRequest {
  exchangeRateId: number;
  fromCurrency: string;
  toCurrency: string;
  forexAmount: number;
}

export interface QuoteRequest {
  fromCurrency: string;
  toCurrency: string;
  forexAmount: number;
}

// ===== Response Types =====

/* User */
export interface LoginResponse {
  code: string;
  message: string;
  data: {
    memberId: string;
    token: string;
  };
}

/* Wallet */
export interface Wallet {
  walletId: number;
  currency: string;
  balance: number;
}

export interface WalletResponse {
  code: string;
  message: string;
  data: {
    totalKrwBalance: number;
    wallets: Wallet[];
  };
}

/* Exchange Rate */
export interface ExchangeRate {
  exchangeRateId: number;
  currency: string;
  rate: number;
  changePercentage: number;
  applyDateTime: string;
}

export interface ExchangeRateResponse {
  code: string;
  message: string;
  data: ExchangeRate[];
}

/* Order */
export interface CreateOrderResponse {
  code: string;
  message: string;
  data: string;
}

export interface QuoteResponse {
  code: string;
  message: string;
  data: {
    krwAmount: number;
    appliedRate: number;
  };
}

export interface OrderList {
  orderId: number;
  fromCurrency: string;
  fromAmount: number;
  toCurrency: string;
  toAmount: number;
  appliedRate: number;
  orderedAt: string;
}

export interface OrdersResponse {
  code: string;
  message: string;
  data: OrderList[];
}
