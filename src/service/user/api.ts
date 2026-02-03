import api from '../axios';
import { USER_ENDPOINTS } from './endpoints';
import { LoginRequest, LoginResponse } from '../../types/serverType';

export const user = {
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    const response = await api.post(USER_ENDPOINTS.LOGIN, null, {
      params: data,
    });
    return response.data;
  },
};
