import { useQuery } from '@tanstack/react-query';
import { exchangeRateApi } from './api';
import { ExchangeRateResponse } from '../../types/serverType';

export const useExchangeRates = () => {
  return useQuery<ExchangeRateResponse, Error>({
    queryKey: ['exchangeRates'],
    queryFn: exchangeRateApi.getLatest,
    refetchInterval: 1000 * 60, // 1분마다 자동 refetch
  });
};
