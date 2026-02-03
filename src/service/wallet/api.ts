import api from '../axios';
import { WALLET_ENDPOINTS } from './endpoints';
import { WalletResponse } from '../../types/serverType';

export const walletApi = {
  getWallets: async (): Promise<WalletResponse> => {
    const response = await api.get(WALLET_ENDPOINTS.GET_WALLETS);
    return response.data;
  },
};
