import api from '../axios';
import { ORDER_ENDPOINTS } from './endpoints';
import {
  CreateOrderRequest,
  QuoteRequest,
  CreateOrderResponse,
  QuoteResponse,
  OrdersResponse,
} from '../../types/serverType';

export const orderApi = {
  createOrder: async (request: CreateOrderRequest): Promise<CreateOrderResponse> => {
    const response = await api.post(ORDER_ENDPOINTS.CREATE_ORDER, request);
    return response.data;
  },

  getQuote: async (params: QuoteRequest): Promise<QuoteResponse> => {
    const response = await api.get(ORDER_ENDPOINTS.GET_QUOTE, { params });
    return response.data;
  },

  getOrders: async (): Promise<OrdersResponse> => {
    const response = await api.get(ORDER_ENDPOINTS.GET_ORDERS);
    return response.data;
  },
};
