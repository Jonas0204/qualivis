import { useState } from 'react';
import { AppRoutes } from './app/AppRoutes';
import { ErrorBoundary } from './app/ErrorBoundary';
import { LoginPage } from './app/LoginPage';
import { Providers } from './app/Providers';
import { RequireAuth } from './app/RequireAuth';
import { AppShell } from './layout/AppShell';

export function App() {
  const [path] = useState(() => window.location.pathname);

  return (
    <ErrorBoundary>
      <Providers>
        <RequireAuth>
          <AppShell>
            <AppRoutes path={path} />
          </AppShell>
        </RequireAuth>
        {path === '/login' && <LoginPage />}
      </Providers>
    </ErrorBoundary>
  );
}
