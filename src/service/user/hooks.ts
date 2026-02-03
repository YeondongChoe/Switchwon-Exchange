import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { LoginRequest, LoginResponse } from '../../types/serverType';
import { user } from './api';
import { useAlertStore } from '../../store/alertStore';

export const useLogin = () => {
  const navigate = useNavigate();
  const { showAlert } = useAlertStore();

  return useMutation<LoginResponse, Error, LoginRequest>({
    mutationFn: user.login,
    onSuccess: (response) => {
      // 토큰 저장
      localStorage.setItem('token', response.data.token);

      // 환전 페이지로 이동
      navigate('/exchange');
    },
    onError: (error) => {
      console.error('로그인 실패:', error);
      showAlert('로그인에 실패했습니다. 다시 시도해주세요.');
    },
  });
};
