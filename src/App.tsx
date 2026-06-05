import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import Router from './routes/Router';
import ApiErrorBoundary from './components/error/Error';

// Create React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

function App() {
  return (
    <ApiErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <Router />
        {(import.meta as any).env.DEV && <ReactQueryDevtools />}
      </QueryClientProvider>
    </ApiErrorBoundary>
  );
}

export default App;
