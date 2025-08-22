import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { MainRoute } from '@/routes';
import { ConnectComponent } from '@/shared/components';
import { StatusBarComponent } from '@/shared/constants';
import { AuthProvider, ConnectProvider, ThemeProvider } from '@/shared/contexts';

import './global.css';

const queryClient = new QueryClient();

function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <StatusBarComponent />
        <ConnectProvider>
          <ConnectComponent>
            <AuthProvider>
              <MainRoute />
            </AuthProvider>
          </ConnectComponent>
        </ConnectProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
