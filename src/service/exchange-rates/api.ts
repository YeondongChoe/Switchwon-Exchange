import api from '../axios';
import { EXCHANGE_RATE_ENDPOINTS } from './endpoints';
import { ExchangeRateResponse } from '../../types/serverType';

export const exchangeRateApi = {
  getLatest: async (): Promise<ExchangeRateResponse> => {
    const response = await api.get(EXCHANGE_RATE_ENDPOINTS.GET_EXCHANGE_RATES);
    return response.data;
  },
};
