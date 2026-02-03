import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { orderApi } from './api';
import { CreateOrderRequest, QuoteRequest, CreateOrderResponse, QuoteResponse, OrdersResponse } from '../../types/serverType';

export const useCreateOrder = () => {
  const queryClient = useQueryClient();

  return useMutation<CreateOrderResponse, Error, CreateOrderRequest>({
    mutationFn: orderApi.createOrder,
    onSuccess: () => {
      // 주문 생성 성공 시 주문 목록과 지갑 데이터 갱신
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['wallets'] });
    },
  });
};

export const useGetQuote = (params: QuoteRequest, enabled: boolean = true) => {
  return useQuery<QuoteResponse, Error>({
    queryKey: ['quote', params],
    queryFn: () => orderApi.getQuote(params),
    enabled,
  });
};

export const useOrders = () => {
  return useQuery<OrdersResponse, Error>({
    queryKey: ['orders'],
    queryFn: orderApi.getOrders,
  });
};
