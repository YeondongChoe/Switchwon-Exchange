import './styles/global.css';
import { QueryProvider } from './service/QueryProvider';
import { Alert } from './components/common/Alert';
import { useAlertStore } from './store/alertStore';
import { QueryClient } from '@tanstack/react-query';
import { RouterProvider } from 'react-router-dom';
import { router } from './routes';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnMount: true,
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
      throwOnError: true,
    },
  },
});

function App() {
  const { message, closeAlert } = useAlertStore();

  return (
    <QueryProvider client={queryClient}>
      <RouterProvider router={router} />
      {message && <Alert message={message} onClose={closeAlert} />}
    </QueryProvider>
  );
}

export default App;
