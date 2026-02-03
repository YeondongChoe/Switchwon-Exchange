import { useQuery } from '@tanstack/react-query';
import { WalletResponse } from '../../types/serverType';
import { walletApi } from './api';

export const useWallets = () => {
  return useQuery<WalletResponse, Error>({
    queryKey: ['wallets'],
    queryFn: walletApi.getWallets,
    refetchInterval: 1000 * 60, // 1분마다 자동 refetch
  });
};
