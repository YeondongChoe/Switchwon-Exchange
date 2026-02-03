import {
  createBrowserRouter,
  Navigate,
  Outlet,
  useNavigate,
} from 'react-router-dom';
import { useEffect } from 'react';
import LoginPage from '../pages/LoginPage';
import ExchangePage from '../pages/ExchangePage';
import HistoryPage from '../pages/HistoryPage';
import { Header } from '../components/layout/Header';

const Layout = () => (
  <>
    <Header />
    <Outlet />
  </>
);

//토큰이 없으면 로그인 페이지로 리다이렉트
const ProtectedRoute = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // 토큰 체크 함수
    const checkToken = () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login', { replace: true });
      }
    };

    // 초기 체크
    checkToken();

    // 1초마다 토큰 체크
    const intervalId = setInterval(checkToken, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [navigate]);

  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Layout />;
};

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/login" replace />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: '/exchange',
        element: <ExchangePage />,
      },
      {
        path: '/history',
        element: <HistoryPage />,
      },
    ],
  },
]);
